/* Admin console: authorization is enforced by Supabase Auth + RLS, not by hiding UI. */
const $ = (s, r=document) => r.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const configured = Boolean(window.NOUR_CONFIG?.supabaseUrl && window.NOUR_CONFIG?.supabaseAnonKey && window.supabase?.createClient);
const db = configured ? window.supabase.createClient(window.NOUR_CONFIG.supabaseUrl, window.NOUR_CONFIG.supabaseAnonKey) : null;
let products = [];
let currentImagePath = null;
let currentImageUrl = "";

function toast(message){const t=$("#adminToast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
function setMessage(id,message){$(id).textContent=message || "";}
function setBusy(button,busy,label){button.disabled=busy;if(busy){button.dataset.oldLabel=button.textContent;button.textContent=label || "جارٍ التنفيذ...";}else{button.textContent=button.dataset.oldLabel || button.textContent;}}
function showLogin(){$("#loginPanel").hidden=false;$("#dashboardPanel").hidden=true;}
function showDashboard(){ $("#loginPanel").hidden=true;$("#dashboardPanel").hidden=false; }
function categoryName(value){return value==="sun"?"شمسية":"طبية";}
function genderName(value){return value==="men"?"رجالي":value==="women"?"حريمي":"للجميع";}
function formatPrice(value){return `${new Intl.NumberFormat("ar-EG").format(Number(value||0))} ج.م`;}
async function verifyOwner(user){
  if(!user?.id)return false;
  const {data,error}=await db.from("store_admins").select("user_id").eq("user_id",user.id).maybeSingle();
  if(error){console.error(error);throw new Error("تعذر التحقق من صلاحية الحساب. تأكد من تنفيذ schema.sql وإضافة حساب المالك إلى جدول store_admins.");}
  return Boolean(data);
}
async function signIn(email,password){
  const {data,error}=await db.auth.signInWithPassword({email,password});
  if(error)throw error;
  const allowed=await verifyOwner(data.user);
  if(!allowed){await db.auth.signOut();throw new Error("هذا الحساب ليس حساب مالك المتجر. لا توجد صلاحية دخول للوحة التحكم.");}
  return data.user;
}
async function loadProducts(){
  $("#productsStatus").textContent="جارٍ تحميل المنتجات...";
  const {data,error}=await db.from("products").select("*").order("sort_order",{ascending:true}).order("created_at",{ascending:false});
  if(error)throw error;
  products=data||[];renderProducts();$("#productsStatus").textContent=`${products.length} منتج`;
}
function renderProducts(){
  const term=$("#adminSearch").value.trim().toLowerCase();
  const list=products.filter(p=>`${p.name||""} ${p.arabic_name||""} ${p.brand||""} ${p.code||""}`.toLowerCase().includes(term));
  $("#totalProducts").textContent=products.length;
  $("#activeProducts").textContent=products.filter(p=>p.active).length;
  $("#hiddenProducts").textContent=products.filter(p=>!p.active).length;
  $("#productsTable").innerHTML=list.map(p=>`<tr>
    <td><div class="table-product"><img src="${esc(p.image_url)}" alt=""><span><b>${esc(p.arabic_name)}</b><small>${esc(p.brand)} · ${esc(p.code)}</small></span></div></td>
    <td>${categoryName(p.category)} · ${genderName(p.gender)}</td><td><b>${formatPrice(p.price)}</b></td><td>${p.stock==null?"—":esc(p.stock)}</td>
    <td><span class="status-pill ${p.active?"":"off"}">${p.active?"ظاهر":"مخفي"}</span></td>
    <td><div class="row-actions"><button class="small-btn" data-edit="${esc(p.id)}">تعديل</button><button class="small-btn" data-toggle="${esc(p.id)}">${p.active?"إخفاء":"إظهار"}</button><button class="small-btn danger" data-delete="${esc(p.id)}">حذف</button></div></td>
  </tr>`).join("");
  $("#emptyProducts").hidden=list.length>0;
}
function resetProductForm(){
  $("#productForm").reset();$("#productId").value="";$("#productOldPrice").value="";$("#productStock").value="";$("#productOrder").value="100";$("#productActive").checked=true;$("#productImageUrl").value="";$("#productImageFile").value="";$("#imagePreview").innerHTML="<span>معاينة صورة المنتج</span>";currentImagePath=null;currentImageUrl="";setMessage("#productMessage","");
}
function openNewProduct(){resetProductForm();$("#formTitle").textContent="إضافة منتج جديد";$("#productModal").hidden=false;}
function closeProductForm(){$("#productModal").hidden=true;}
function editProduct(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  resetProductForm();$("#formTitle").textContent="تعديل بيانات المنتج";$("#productId").value=p.id;
  $("#productArabic").value=p.arabic_name||"";$("#productName").value=p.name||"";$("#productBrand").value=p.brand||"";$("#productCode").value=p.code||"";
  $("#productCategory").value=p.category;$("#productGender").value=p.gender;$("#productPrice").value=p.price;$("#productOldPrice").value=p.old_price??"";$("#productStock").value=p.stock??"";$("#productOrder").value=p.sort_order??100;
  $("#productTag").value=p.tag||"";$("#productDescription").value=p.description||"";$("#productSpecs").value=p.specs||"";$("#productImageUrl").value=p.image_url||"";$("#productSource").value=p.source_url||"";$("#productSourceName").value=p.source_name||"";$("#productActive").checked=Boolean(p.active);
  currentImagePath=p.image_path||null;currentImageUrl=p.image_url||"";
  $("#imagePreview").innerHTML=p.image_url?`<img src="${esc(p.image_url)}" alt="معاينة المنتج">`:`<span>معاينة صورة المنتج</span>`;
  $("#productModal").hidden=false;
}
function previewFile(file){
  if(!file){return;}
  if(!["image/jpeg","image/png","image/webp","image/avif"].includes(file.type)){setMessage("#productMessage","نوع الصورة غير مدعوم. استخدم JPG أو PNG أو WEBP أو AVIF.");$("#productImageFile").value="";return;}
  if(file.size>5*1024*1024){setMessage("#productMessage","حجم الصورة أكبر من 5 ميجابايت.");$("#productImageFile").value="";return;}
  setMessage("#productMessage","");const url=URL.createObjectURL(file);$("#imagePreview").innerHTML=`<img src="${url}" alt="معاينة الصورة الجديدة">`;
}
async function saveProduct(event){
  event.preventDefault();const button=$("#saveProductButton");setBusy(button,true,"جارٍ الحفظ...");setMessage("#productMessage","");
  try{
    const id=$("#productId").value || crypto.randomUUID();
    const file=$("#productImageFile").files[0];const enteredImageUrl=$("#productImageUrl").value.trim();let imageUrl=enteredImageUrl||currentImageUrl;let imagePath=(enteredImageUrl && enteredImageUrl!==currentImageUrl)?null:currentImagePath;
    if(file){
      const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"");
      const path=`${id}/${Date.now()}-${crypto.randomUUID()}.${ext||"jpg"}`;
      const {error:uploadError}=await db.storage.from("product-images").upload(path,file,{cacheControl:"3600",upsert:false,contentType:file.type});
      if(uploadError)throw uploadError;
      imagePath=path;imageUrl=db.storage.from("product-images").getPublicUrl(path).data.publicUrl;
    }
    if(!imageUrl)throw new Error("أضف رابط صورة أو ارفع صورة من جهازك.");
    const payload={
      id,arabic_name:$("#productArabic").value.trim(),name:$("#productName").value.trim(),brand:$("#productBrand").value.trim(),code:$("#productCode").value.trim(),
      category:$("#productCategory").value,gender:$("#productGender").value,price:Number($("#productPrice").value),old_price:$("#productOldPrice").value===""?null:Number($("#productOldPrice").value),
      stock:$("#productStock").value===""?null:Number($("#productStock").value),sort_order:Number($("#productOrder").value||100),tag:$("#productTag").value.trim(),description:$("#productDescription").value.trim(),specs:$("#productSpecs").value.trim(),
      image_url:imageUrl,image_path:imagePath,source_url:$("#productSource").value.trim()||null,source_name:$("#productSourceName").value.trim()||null,active:$("#productActive").checked,updated_at:new Date().toISOString()
    };
    if(payload.old_price!=null && payload.old_price<payload.price)throw new Error("السعر قبل الخصم يجب أن يكون أكبر من سعر البيع.");
    const {error}=await db.from("products").upsert(payload,{onConflict:"id"});if(error)throw error;
    if(currentImagePath && currentImagePath!==imagePath){await db.storage.from("product-images").remove([currentImagePath]);}
    await loadProducts();closeProductForm();toast("تم حفظ المنتج بنجاح، وسيظهر التحديث في المتجر.");
  }catch(error){console.error(error);setMessage("#productMessage",error.message||"تعذر حفظ المنتج. راجع الاتصال والصلاحيات.");}
  finally{setBusy(button,false);}
}
async function toggleProduct(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  const {error}=await db.from("products").update({active:!p.active,updated_at:new Date().toISOString()}).eq("id",id);
  if(error){toast(error.message);return;}await loadProducts();toast(p.active?"تم إخفاء المنتج من المتجر":"تم إظهار المنتج في المتجر");
}
async function deleteProduct(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  if(!confirm(`هل أنت متأكد من حذف المنتج «${p.arabic_name}»؟ لا يمكن التراجع عن الحذف.`))return;
  const {error}=await db.from("products").delete().eq("id",id);if(error){toast(error.message);return;}
  if(p.image_path){const {error:storageError}=await db.storage.from("product-images").remove([p.image_path]);if(storageError)console.warn("Image cleanup failed:",storageError);}
  await loadProducts();toast("تم حذف المنتج.");
}

if(!configured){
  $("#setupWarning").hidden=false;
  $("#setupWarning").textContent="لم يتم إعداد اتصال Supabase بعد. افتح config.js وأضف Project URL وPublishable/anon key. لا تضع service_role key في هذا الملف.";
  $("#loginButton").disabled=true;
}
$("#loginForm").addEventListener("submit",async e=>{
  e.preventDefault();if(!db)return;const button=$("#loginButton");setBusy(button,true,"جارٍ التحقق...");setMessage("#loginMessage","");
  try{await signIn($("#loginEmail").value.trim(),$("#loginPassword").value);showDashboard();await loadProducts();}
  catch(error){setMessage("#loginMessage",error.message||"تعذر تسجيل الدخول.");}
  finally{setBusy(button,false);}
});
$("#forgotPassword").addEventListener("click",async()=>{
  if(!db)return;const email=$("#loginEmail").value.trim();if(!email){setMessage("#loginMessage","اكتب البريد الإلكتروني أولًا ثم اضغط نسيت كلمة المرور.");return;}
  const {error}=await db.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
  setMessage("#loginMessage",error?error.message:"لو البريد مسجل، هيوصلك رابط إعادة تعيين كلمة المرور.");
});
$("#logoutButton").addEventListener("click",async()=>{await db.auth.signOut();showLogin();$("#loginPassword").value="";setMessage("#loginMessage","");});
$("#newProductButton").addEventListener("click",openNewProduct);$("#closeProductModal").addEventListener("click",closeProductForm);$("#cancelProduct").addEventListener("click",closeProductForm);$("#productForm").addEventListener("submit",saveProduct);
$("#productImageFile").addEventListener("change",e=>previewFile(e.target.files[0]));$("#adminSearch").addEventListener("input",renderProducts);
$("#productsTable").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]");const toggle=e.target.closest("[data-toggle]");const del=e.target.closest("[data-delete]");if(edit)editProduct(edit.dataset.edit);if(toggle)toggleProduct(toggle.dataset.toggle);if(del)deleteProduct(del.dataset.delete);});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeProductForm();});

(async()=>{
  if(!db)return;
  try{
    const {data:{session}}=await db.auth.getSession();
    if(session?.user){const ok=await verifyOwner(session.user);if(ok){showDashboard();await loadProducts();}else{await db.auth.signOut();showLogin();}}
  }catch(error){console.error(error);showLogin();setMessage("#loginMessage",error.message||"تعذر استعادة جلسة الدخول.");}
})();
