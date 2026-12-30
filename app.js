/* NOUR OPTICS storefront. Public visitors can only read active products. */
const STORE_CONFIG = {
  STORE_NAME: window.NOUR_CONFIG?.storeName || "نور أوبتكس",
  WHATSAPP_NUMBER: window.NOUR_CONFIG?.whatsappNumber || "",
  CURRENCY: "ج.م"
};

let products = [
  {
    id: "taj-suofeia-0436", name: "SUOFEIA Women's Hexagonal Metal Eyeglasses – Silver", arabic: "SUOFEIA إطار طبي سداسي – فضي",
    code: "SKU0436", brand: "SUOFEIA", category: "optical", gender: "women", price: 312, oldPrice: 390,
    tag: "خصم معلن بالمصدر", image: "https://taj-optics.com/wp-content/uploads/2026/12/SKU0436_Front-600x600.webp",
    description: "إطار طبي معدني بتصميم سداسي ولون فضي. السعر المعروض هو سعر الإطار فقط وفق صفحة المنتج.",
    specs: "نوع المنتج: إطار طبي · الخامة: معدن · اللون: فضي · السعر المرجعي: 312 جنيه بدلًا من 390 جنيه.",
    source: "https://taj-optics.com/product/suofeia/", sourceName: "Taj Optics Egypt"
  },
  {
    id: "coc-m010", name: "COC M010 Women's Eyeglasses – Nude", arabic: "COC M010 إطار طبي حريمي – نود",
    code: "M010 C5", brand: "COC", category: "optical", gender: "women", price: 1200,
    tag: "إطار طبي", image: "https://cdn.shopify.com/oxygen-v2/57244/175014/357659/5517740/images/products/m010/c5/m010-c5-front-clean.webp",
    description: "إطار نظر من COC بلون نود. السعر المنشور للفريم، والعدسات تُسعّر بصورة منفصلة حسب الروشتة.",
    specs: "الموديل: M010 · اللون: نود · مقاس العدسة: 55 مم · الكوبري: 18 مم · الذراع: 145 مم · الفريم فقط.",
    source: "https://coceyewear.com/eyeglasses/m010?color=c5", sourceName: "COC Eyewear"
  },
  {
    id: "coc-mb7075", name: "COC MB7075 Men's Eyeglasses – Transparent", arabic: "COC MB7075 إطار طبي رجالي – شفاف",
    code: "MB7075 C6", brand: "COC", category: "optical", gender: "men", price: 1500,
    tag: "إطار طبي", image: "https://cdn.shopify.com/s/files/1/0589/7620/7053/files/mb7075-c6-front-clean.webp?v=1796766048",
    description: "إطار طبي شفاف بتصميم رجالي. السعر المرجعي للفريم فقط، ولا يشمل عدسات الوصفة.",
    specs: "الموديل: MB7075 · اللون: شفاف · مقاس العدسة: 48 مم · الكوبري: 21 مم · الذراع: 145 مم · الفريم فقط.",
    source: "https://coceyewear.com/products/eyeglasses-mb7075", sourceName: "COC Eyewear"
  },
  {
    id: "coc-tovan-th2130", name: "TOVAN TH2130 Eyeglasses – Black", arabic: "TOVAN TH2130 إطار طبي – أسود",
    code: "TH2130 C1", brand: "TOVAN", category: "optical", gender: "unisex", price: 1750,
    tag: "إطار طبي", image: "https://cdn.shopify.com/s/files/1/0589/7620/7053/files/th2130-c1-frame-front-1800.webp?v=1792264551",
    description: "إطار نظر TOVAN باللون الأسود. صفحة المتجر تعرض سعر الفريم منفصلًا عن سعر العدسات.",
    specs: "الموديل: TH2130 · اللون: أسود · مقاس العدسة: 51 مم · الكوبري: 21 مم · الذراع: 145 مم · الفريم فقط.",
    source: "https://coceyewear.com/products/eyeglasses-tovan-th2130", sourceName: "COC Eyewear"
  },
  {
    id: "coc-vegas-7085", name: "VEGAS 7085 Eyeglasses – Matte Black", arabic: "VEGAS 7085 إطار طبي – أسود مطفي",
    code: "7085 C2", brand: "VEGAS", category: "optical", gender: "unisex", price: 1200,
    tag: "إطار طبي", image: "https://cdn.shopify.com/s/files/1/0589/7620/7053/files/7085-c2-front-clean.webp?v=1796765951",
    description: "إطار نظر VEGAS باللون الأسود المطفي. السعر المنشور للفريم فقط، والعدسات الطبية لها سعر منفصل.",
    specs: "الموديل: 7085 · اللون: أسود مطفي · الفريم فقط · اسأل المختص عن العدسات المتاحة.",
    source: "https://coceyewear.com/products/eyeglasses-vegas-7085", sourceName: "COC Eyewear"
  },
  {
    id: "coc-vegas-v2067", name: "VEGAS V2067 Polarized Sunglasses – Camel Brown", arabic: "VEGAS V2067 نظارة شمس – بني جملي",
    code: "V2067 S C2", brand: "VEGAS", category: "sun", gender: "men", price: 1200,
    tag: "عدسات بولارايزد", image: "https://cdn.shopify.com/oxygen-v2/57244/175014/357659/5517740/images/products/v2067/c2/v2067-c2-front-clean.webp",
    description: "نظارة شمس VEGAS V2067 بلون بني جملي مع عدسات مستقطبة حسب صفحة المنتج.",
    specs: "الموديل: V2067 · اللون: بني جملي · عدسات Polarized · مقاس العدسة: 52 مم · الكوبري: 21 مم · الذراع: 140 مم.",
    source: "https://coceyewear.com/sunglasses/v2067", sourceName: "COC Eyewear"
  },
  {
    id: "coc-vegas-v2049", name: "VEGAS Raptor V2049 Polarized Sunglasses – Black/Gold", arabic: "VEGAS Raptor V2049 نظارة شمس – أسود وذهبي",
    code: "V2049 C6", brand: "VEGAS", category: "sun", gender: "men", price: 1500,
    tag: "عدسات بولارايزد", image: "https://cdn.shopify.com/oxygen-v2/57244/175014/357659/5517740/images/products/v2049/c6/v2049-c6-front-clean.webp",
    description: "نظارة شمس VEGAS Raptor بإطار أسود ولمسات ذهبية وعدسات مستقطبة وفق وصف المنتج.",
    specs: "الموديل: V2049 · اللون: أسود/ذهبي · عدسات Polarized · حماية UV مذكورة في صفحة المصدر · مقاس العدسة: 50 مم · الكوبري: 23 مم · الذراع: 149 مم.",
    source: "https://coceyewear.com/sunglasses/v2049", sourceName: "COC Eyewear"
  },
  {
    id: "coc-vegas-ols6003a", name: "VEGAS OLS6003A Women's Sunglasses – Black", arabic: "VEGAS OLS6003A نظارة شمس حريمي – أسود",
    code: "OLS6003A C1", brand: "VEGAS", category: "sun", gender: "women", price: 2500,
    tag: "عدسات بولارايزد", image: "https://cdn.shopify.com/oxygen-v2/57244/175014/357659/5517740/images/products/ols6003a/c1/ols6003a-c1-front-clean.webp",
    description: "نظارة شمس حريمي من VEGAS بتصميم أسود وعدسات مستقطبة وفق صفحة المنتج.",
    specs: "الموديل: OLS6003A · اللون: أسود · عدسات Polarized · مقاس العدسة: 53 مم · الكوبري: 17 مم · الذراع: 140 مم.",
    source: "https://coceyewear.com/sunglasses/ols6003a", sourceName: "COC Eyewear"
  }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const formatPrice = value => `${new Intl.NumberFormat("ar-EG").format(Number(value || 0))} ${STORE_CONFIG.CURRENCY}`;
let currentFilter = "all";
let cart = loadCart();
let toastTimer;
const hasSupabaseConfig = Boolean(window.NOUR_CONFIG?.supabaseUrl && window.NOUR_CONFIG?.supabaseAnonKey && window.supabase?.createClient);
const db = hasSupabaseConfig ? window.supabase.createClient(window.NOUR_CONFIG.supabaseUrl, window.NOUR_CONFIG.supabaseAnonKey) : null;

function normalizeProduct(row){
  return {
    id: row.id,
    name: row.name || "",
    arabic: row.arabic_name || "",
    code: row.code || "",
    brand: row.brand || "",
    category: row.category || "optical",
    gender: row.gender || "unisex",
    price: Number(row.price || 0),
    oldPrice: row.old_price == null ? null : Number(row.old_price),
    tag: row.tag || "اختيار مميز",
    image: row.image_url || "",
    description: row.description || "",
    specs: row.specs || "",
    source: row.source_url || "",
    sourceName: row.source_name || ""
  };
}
function loadCart(){
  try { return JSON.parse(localStorage.getItem("nour-optics-cart") || "[]").filter(x => x && typeof x.id === "string" && Number(x.qty) > 0); }
  catch { return []; }
}
function saveCart(){ localStorage.setItem("nour-optics-cart", JSON.stringify(cart)); }
function getCartCount(){ return cart.reduce((sum,item)=>sum+item.qty,0); }
function getCartTotal(){ return cart.reduce((sum,item)=>sum+(products.find(p=>p.id===item.id)?.price || 0)*item.qty,0); }
function showToast(message){ const el=$("#toast"); if(!el)return; el.textContent=message; el.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),2600); }
function getCategoryLabel(p){ return p.category === "sun" ? "نظارات شمس" : "نظارات طبية"; }
function getGenderLabel(p){ return p.gender === "men" ? "رجالي" : p.gender === "women" ? "حريمي" : "للجميع"; }
function escapeHTML(value){return String(value ?? "").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function productCard(p){
  const old = p.oldPrice ? `<span class="product-old-price">${formatPrice(p.oldPrice)}</span>` : "";
  const source = p.source ? `<a class="source-link" href="${escapeHTML(p.source)}" target="_blank" rel="noopener">مصدر المنتج والسعر ↗</a>` : "";
  return `<article class="product-card">
    <div class="product-media">
      <span class="product-tag">${escapeHTML(p.tag)}</span><span class="product-type" aria-hidden="true">${p.category === "sun" ? "☼" : "◉"}</span>
      <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.arabic)}" loading="lazy" onerror="this.style.opacity='0.15';this.alt='تعذر تحميل صورة المنتج'">
    </div>
    <div class="product-meta"><span>${escapeHTML(p.brand)} · ${escapeHTML(p.code)}</span><span>${getGenderLabel(p)}</span></div>
    <h3 class="product-name">${escapeHTML(p.arabic)}</h3><p class="product-desc">${escapeHTML(p.description)}</p>
    <div class="product-price-row"><span class="product-price">${formatPrice(p.price)}</span>${old}</div>
    <div class="product-actions"><button class="add-btn" data-add="${escapeHTML(p.id)}">أضف للسلة</button><button class="details-btn" data-details="${escapeHTML(p.id)}" aria-label="تفاصيل ${escapeHTML(p.arabic)}">＋</button></div>
    ${source}
  </article>`;
}
function renderProducts(){
  const term=$("#searchInput").value.trim().toLowerCase();
  const sort=$("#sortSelect").value;
  let list=products.filter(p=>{
    const matchesFilter=currentFilter === "all" || p.category === currentFilter || p.gender === currentFilter;
    const searchable=`${p.name} ${p.arabic} ${p.code} ${p.brand} ${getCategoryLabel(p)} ${getGenderLabel(p)}`.toLowerCase();
    return matchesFilter && searchable.includes(term);
  });
  if(sort === "low") list.sort((a,b)=>a.price-b.price);
  if(sort === "high") list.sort((a,b)=>b.price-a.price);
  if(sort === "name") list.sort((a,b)=>a.arabic.localeCompare(b.arabic,"ar"));
  $("#productGrid").innerHTML=list.map(productCard).join("");
  $("#visibleCount").textContent=new Intl.NumberFormat("ar-EG").format(list.length);
  $("#emptyState").hidden=list.length>0;
}
function setFilter(filter){
  currentFilter=filter;
  $$(".filter-pill").forEach(btn=>btn.classList.toggle("active",btn.dataset.filter===filter));
  renderProducts();
}
function addToCart(id){
  if(!products.some(p=>p.id===id))return;
  const item=cart.find(x=>x.id===id);
  if(item) item.qty++;
  else cart.push({id,qty:1});
  saveCart(); renderCart(); showToast("اتضافت للسلة بنجاح");
}
function updateQty(id,delta){
  const item=cart.find(x=>x.id===id); if(!item)return;
  item.qty+=delta; if(item.qty<=0)cart=cart.filter(x=>x.id!==id);
  saveCart();renderCart();
}
function removeItem(id){cart=cart.filter(x=>x.id!==id);saveCart();renderCart();}
function renderCart(){
  $("#cartCount").textContent=new Intl.NumberFormat("ar-EG").format(getCartCount());
  $("#drawerCount").textContent=`${new Intl.NumberFormat("ar-EG").format(getCartCount())} منتج`;
  const content=$("#cartContent");
  cart=cart.filter(item=>products.some(p=>p.id===item.id));
  if(!cart.length){content.innerHTML=`<div class="cart-empty"><span>◇</span><h3>السلة لسه فاضية</h3><p>اختار النظارة اللي تعجبك وهنضيفها هنا.</p></div>`;$("#cartBottom").hidden=true;saveCart();return;}
  content.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-item"><img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.arabic)}"><div><h4>${escapeHTML(p.arabic)}</h4><div class="cart-item-price">${formatPrice(p.price*item.qty)}</div><div class="qty-control"><button data-qty="${escapeHTML(p.id)}" data-delta="-1" aria-label="تقليل الكمية">−</button><span>${new Intl.NumberFormat("ar-EG").format(item.qty)}</span><button data-qty="${escapeHTML(p.id)}" data-delta="1" aria-label="زيادة الكمية">＋</button></div></div><button class="remove-item" data-remove="${escapeHTML(p.id)}" aria-label="حذف المنتج">×</button></div>`;}).join("");
  $("#cartTotal").textContent=formatPrice(getCartTotal());$("#checkoutTotal").textContent=formatPrice(getCartTotal());$("#cartBottom").hidden=false;
  saveCart();
}
function openCart(){ $("#overlay").classList.add("visible");$("#cartDrawer").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false");document.body.classList.add("locked"); }
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("visible");$("#cartDrawer").setAttribute("aria-hidden","true");document.body.classList.remove("locked"); }
function openCheckout(){
  if(!cart.length){showToast("السلة فاضية");return;}
  closeCart();$("#checkoutTotal").textContent=formatPrice(getCartTotal());$("#checkoutModal").hidden=false;$("#overlay").classList.add("visible");document.body.classList.add("locked");$("#customerName").focus();
}
function closeCheckout(){$("#checkoutModal").hidden=true;$("#overlay").classList.remove("visible");document.body.classList.remove("locked");}
function showProduct(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  const old=p.oldPrice?`<span class="product-old-price">${formatPrice(p.oldPrice)}</span>`:"";
  const source=p.source?`<a href="${escapeHTML(p.source)}" target="_blank" rel="noopener">مراجعة صفحة المنتج الأصلية لدى ${escapeHTML(p.sourceName || "المصدر")} ↗</a>`:"";
  $("#productModalBody").innerHTML=`<div class="product-modal-image"><img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.arabic)}"></div><div class="product-modal-copy"><div class="product-meta"><span>${escapeHTML(p.brand)} · ${escapeHTML(p.code)}</span><span>${getCategoryLabel(p)}</span></div><h2 class="product-name">${escapeHTML(p.arabic)}</h2><p>${escapeHTML(p.description)}</p><div class="product-price-row"><span class="product-price">${formatPrice(p.price)}</span>${old}</div><div class="product-specs">${escapeHTML(p.specs).replace(/\n/g,"<br>")}<br>الجنس: ${getGenderLabel(p)}</div><div class="product-modal-actions"><button class="btn btn-gold" data-modal-add="${escapeHTML(p.id)}">أضف للسلة <span>←</span></button>${source}</div></div>`;
  $("#productModal").hidden=false;$("#overlay").classList.add("visible");document.body.classList.add("locked");
}
function closeProduct(){$("#productModal").hidden=true;$("#overlay").classList.remove("visible");document.body.classList.remove("locked");}
function buildWhatsAppMessage(form){
  const lines=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `• ${p.arabic} (${p.code}) × ${item.qty} = ${formatPrice(p.price*item.qty)}`;});
  return `طلب جديد من موقع ${STORE_CONFIG.STORE_NAME}\n\nالاسم: ${form.name}\nالموبايل: ${form.phone}\nالعنوان: ${form.address}\nملاحظات: ${form.notes || "لا يوجد"}\n\nالمنتجات:\n${lines.join("\n")}\n\nإجمالي المنتجات: ${formatPrice(getCartTotal())}\n\nبرجاء تأكيد التوافر والسعر النهائي ومصاريف التوصيل قبل إتمام الطلب.`;
}
function submitOrder(event){
  event.preventDefault();
  const error=$("#formError");error.textContent="";
  const form={name:$("#customerName").value.trim(),phone:$("#customerPhone").value.trim(),address:$("#customerAddress").value.trim(),notes:$("#customerNotes").value.trim()};
  if(!form.name||!form.phone||!form.address){error.textContent="من فضلك اكتب الاسم ورقم الموبايل والعنوان.";return;}
  if(!STORE_CONFIG.WHATSAPP_NUMBER || !/^\d{10,15}$/.test(STORE_CONFIG.WHATSAPP_NUMBER)){
    error.textContent="رقم واتساب المتجر غير مضبوط. أضف الرقم في ملف config.js بصيغة دولية من غير + أو مسافات.";
    return;
  }
  const url=`https://wa.me/${STORE_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage(form))}`;
  window.open(url,"_blank","noopener");
}
async function loadLiveProducts(){
  if(!db)return;
  try{
    const {data,error}=await db.from("products").select("*").eq("active",true).order("sort_order",{ascending:true}).order("created_at",{ascending:false});
    if(error)throw error;
    products=(data || []).map(normalizeProduct);
    const note=$(".catalog-footnote");
    if(note)note.textContent="تُحدّث بيانات المنتجات والأسعار بواسطة إدارة المتجر. أسعار الإطارات الطبية لا تشمل العدسات إلا إذا ذُكر غير ذلك في تفاصيل المنتج.";
  }catch(error){
    console.error("Could not load live catalogue:",error);
    products=[];
    showToast("تعذر تحميل الكتالوج المباشر. راجع إعدادات الاتصال بقاعدة البيانات.");
  }
}
function subscribeToCatalogChanges(){
  if(!db)return;
  db.channel("nour-optics-products")
    .on("postgres_changes",{event:"*",schema:"public",table:"products"},async()=>{
      await loadLiveProducts();
      renderProducts();
      renderCart();
    })
    .subscribe();
}

$("#filterPills").addEventListener("click",e=>{const btn=e.target.closest("[data-filter]");if(btn)setFilter(btn.dataset.filter);});
$("#productGrid").addEventListener("click",e=>{const add=e.target.closest("[data-add]");const detail=e.target.closest("[data-details]");if(add)addToCart(add.dataset.add);if(detail)showProduct(detail.dataset.details);});
$("#cartContent").addEventListener("click",e=>{const qty=e.target.closest("[data-qty]");const remove=e.target.closest("[data-remove]");if(qty)updateQty(qty.dataset.qty,Number(qty.dataset.delta));if(remove)removeItem(remove.dataset.remove);});
$("#productModalBody").addEventListener("click",e=>{const add=e.target.closest("[data-modal-add]");if(add){addToCart(add.dataset.modalAdd);closeProduct();openCart();}});
$("#searchInput").addEventListener("input",renderProducts);$("#sortSelect").addEventListener("change",renderProducts);
$("#clearFilters").addEventListener("click",()=>{$("#searchInput").value="";$("#sortSelect").value="featured";setFilter("all");});
$("#openCart").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closeCart);$("#overlay").addEventListener("click",()=>{closeCart();closeCheckout();closeProduct();});
$("#showCheckout").addEventListener("click",openCheckout);$("#closeCheckout").addEventListener("click",closeCheckout);$("#checkoutForm").addEventListener("submit",submitOrder);$("#closeProduct").addEventListener("click",closeProduct);
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));$$("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
$$("[data-footer-filter]").forEach(a=>a.addEventListener("click",()=>setFilter(a.dataset.footerFilter)));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();closeCheckout();closeProduct();}});
$("#year").textContent=new Date().getFullYear();
(async()=>{await loadLiveProducts();renderProducts();renderCart();subscribeToCatalogChanges();})();
