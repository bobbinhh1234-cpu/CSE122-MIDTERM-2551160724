// Bài thi CSE122: viết JavaScript tại đây.

const product = [
  {
    name: "Tour Hạ Long 2N1Đ",
    price: 2990000,
    desc:"Du thuyền, tham quan vịnh và hang động.",
    image:"assets/images/item-01.jpg"
  },
  {
    name: "Tour Hội An 3N2Đ",
    price: 4290000,
    desc:"Phố cổ, làng nghề và ẩm thực đặc sắc.",
    image:"assets/images/item-02.jpg"
  },
  {
    name: "Tour Sapa 3N2Đ",
    price: 4990000,
    desc:"Ruộng bậc thang,Fansipan và bản làng.",
    image:"assets/images/item-03.jpg"
  }
];

let cart= JSON.parse(localStorage.getItem("cart")||"[]");
const list=document.querySelector("#cart-body");

function money(n)
{
    return new Intl.NumberFormat("vi-VN").format(n) +"đ";
}


let sp= document.querySelector(".row");
function render()
{
    sp.replaceChildren(
        ...product.map((p)=>{
            const col = document.createElement("div");
            col.className = "col";
            col.innerHTML=`<article class="card shadow-sm border-0 position-relative h-100" >
                                <img class="card-img-top product-img p-3" src="${p.image}" alt="${p.image}" />
                                <div class="card-body d-flex flex-column">
                                <h3 class="h5">${p.name}</h3>
                                <p class="text-secondary">${p.desc}</p>
                                <p class="price fw-semibold"> </p>
                                <div class="mt-auto d-flex gap-2">
                                <button class="flex-grow-1 add" >+ Thêm vào giỏ</button>
                                </div>
                        </article>`;
            col.querySelector(".add").addEventListener("click",()=>{add(p);});
            col.querySelector(".price").textContent=money(p.price);
            return col;
    }));
}

function renderList() {
    if (!list) return;

    list.replaceChildren(
        ...cart.map((item) => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>
                    <img class="cart-thumb" src="${item.image}" alt="${item.name}">
                    <strong>${item.name}</strong>
                </td>

                <td class="list-price">${money(item.price)}</td>

                <td>
                    <span class="qty">
                        <button class="list-reduce">−</button>
                        <span class="list-count">${item.qty}</span>
                        <button class="list-add">+</button>
                    </span>
                </td>

                <td class="money">${money(item.price * item.qty)}</td>

                <td>
                    <button class="list-remove">Xóa</button>
                </td>
            `;

            tr.querySelector(".list-reduce").addEventListener("click", () => {
                down(item);
            });

            tr.querySelector(".list-add").addEventListener("click", () => {
                add(item);
            });

            tr.querySelector(".list-remove").addEventListener("click", () => {
                removeItem(item);
            });

            return tr;
        })
    );
}

function updateCart(){
    document.querySelector("#count-cart").textContent=cart.reduce((s,p)=>s+p.qty,0);
    document.querySelector("#cart-total").textContent=money(cart.reduce((s,p)=>s+p.qty*p.price,0));
    localStorage.setItem("cart",JSON.stringify(cart));
}

function add(p)
{
    const item = cart.find((x) => x.name === p.name);

    item ? item.qty++ : cart.push({...p, qty: 1});

    updateCart();
    renderList();
}

function down(p) {
    const item = cart.find((x) => x.name === p.name);

    if (!item) return;

    item.qty--;

    if (item.qty === 0) {
        cart = cart.filter((x) => x.name !== p.name);
    }

    updateCart();
    renderList();
}

function removeItem(p) {
    cart = cart.filter((x) => x.name !== p.name);

    updateCart();
    renderList();
}

document.querySelector(".remove").addEventListener("click",()=>
{
    cart=[];
    updateCart();
    renderList();
})

document.querySelector("#booking-form").addEventListener("submit",(e)=>{
    e.preventDefault();
    const f=e.currentTarget;
    document.querySelector("#formStatus").classList.remove("visi");
    document.querySelector("#formStatus").textContent= f.checkValidity() ? `cảm ơn quý khách ${f.elements.fullname.value.trim()} đã đặt hàng`:`vui lòng nhập lại`;
    f.classList.add("was-validated");
});

document.querySelector("#booking-form").addEventListener("change",()=>{
    document.querySelector("#formStatus").classList.add("visi");
});

render();
updateCart();
renderList();




