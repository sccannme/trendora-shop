/* =======================
   PRODUCTS DATA
======================= */

const products = [
    {
      id: 1,
      name: "White Leather Bag",
      price: 45,
      oldPrice: 60,
      image: "img/bagspitak2.jpg",
      hoverImage: "img/bagspitak1.jpg",
      badge: "NEW",
      category: "bag"
    },
    {
      id: 2,
      name: "Beige Mini Bag",
      price: 38,
      oldPrice: 50,
      image: "img/bagsptakkk2.jpg",
      hoverImage: "img/bagsptakkk1.jpg",
      badge: "SALE",
      category: "bag"
    },
    {
      id: 3,
      name: "Gucci Bag",
      price: 56,
      oldPrice: 79,
      image: "img/baggucci2.jpg",
      hoverImage: "img/baggucci1.jpg",
      badge: "SALE",
      category: "bag"
    },
    {
      id: 4,
      name: "Black R Bag",
      price: 41,
      oldPrice: 56,
      image: "img/bagblackR2.jpg",
      hoverImage: "img/bagmodelr2.jpg",
      badge: "SALE",
      category: "bag"
    },
    {
      id: 5,
      name: "Givenchy Bag",
      price: 98,
      oldPrice: 129,
      image: "img/givenchybag.jpg",
      hoverImage: "img/givenchylook2.jpg",
      badge: "SALE",
      category: "bag"
    },
    {
      id: 6,
      name: "Versace Mini Bag",
      price: 399,
      oldPrice: 589,
      image: "img/versaceminibag.jpg",
      hoverImage: "img/versacebagmodel.jpg",
      badge: "SALE",
      category: "bag"
    },
    {
      id: 7,
      name: "Louis Vuitton Bag",
      price: 380,
      oldPrice: 576,
      image: "img/luisbag.jpeg",
      hoverImage: "img/louisvbaglook.jpg",
      badge: "SALE",
      category: "bag"
    },
    {
      id: 8,
      name: "Fendi Bag",
      price: 320,
      oldPrice: 469,
      image: "img/fendibag.jpg",
      hoverImage: "img/fendibagmodel.jpg",
      badge: "SALE",
      category: "bag"
    },
    {
        id: 9,
        name: "Versace Look",
        price: 1230,
        oldPrice: 1990,
        image: "img/veersacelook1.jpg",
        hoverImage: "img/versacelookshirt.jpg",
        badge: "NEW",
        category: "clothing",

    },
    {
        id: 10,
        name: "Louis Vuitton Look",
        price: 1107,
        oldPrice: 1340,
        image: "img/lvitonlook.jpg",
        hoverImage: "img/lvitonlook2.jpg",
        badge: "NEW",
        category: "clothing",

    },
    {
        id: 11,
        name: "Givenchy Look",
        price: 1059,
        oldPrice: 1249,
        image: "img/givenchylook1-2.jpg",
        hoverImage: "img/givenchylook1-3.jpg",
        badge: "NEW",
        category: "clothing",

    },
    {
        id: 12,
        name: "Boss Black Look",
        price: 750,
        oldPrice: 870,
        image: "img/blacklook-2.png",
        hoverImage: "img/blacklook-3.jpg",
        badge: "NEW",
        category: "clothing",

    },
    {
        id: 13,
        name: "Summer Gold",
        price: 670,
        oldPrice: 760,
        image: "img/goldlook.jpg",
        hoverImage: "img/goldlook2.jpg",
        badge: "NEW",
        category: "clothing",

    },
    {
        id: 14,
        name: "Mocha Boss",
        price: 578,
        oldPrice: 659,
        image: "img/brownlook.jpg",
        hoverImage: "img/brownlook2.jpg",
        badge: "NEW",
        category: "clothing",

    },
    {
        id:15,
        name:"Denim & Gold",
        price: 560,
        oldPrice: 649,
        image: "img/gold.jpg",
        hoverImage:"img/gold2.jpg",
        badge: "NEW",
        category: "clothing"
    },
    {
        id:16,
        name:"Dark Allure",
        price: 450,
        oldPrice: 489,
        image: "img/elegantblack.jpg",
        hoverImage:"img/elegantblack2.jpg",
        badge: "NEW",
        category: "clothing"
    }
  ];


  
  /* =======================
     RENDER PRODUCTS
  ======================= */
  

  
  /* RENDER PRODUCTS */
  const productsContainer = document.querySelector(".products");
  
  function renderProducts(category = "all") {
    productsContainer.innerHTML = "";
    const filteredProducts =
      category === "all"
        ? products
        : products.filter(p => p.category === category);
  
    filteredProducts.forEach(product => {
      productsContainer.innerHTML += `
        <div class="card">
          <span class="badge">${product.badge}</span>
          <img src="${product.image}" data-main="${product.image}" data-hover="${product.hoverImage}" alt="${product.name}">
          <h4>${product.name}</h4>
          <p class="price">$${product.price} <span>$${product.oldPrice}</span></p>
          <button class="btn">Add to cart</button>
        </div>
      `;
    });
  }
  
  /* CATEGORY FILTER */
  document.querySelectorAll(".sidebar li").forEach(btn => {
    btn.addEventListener("click", () => renderProducts(btn.dataset.category));
  });
  
  /* IMAGE HOVER ANIMATION */
  document.addEventListener("mouseover", e => {
    if(e.target.tagName==="IMG" && e.target.dataset.hover){
      const img = e.target;
      img.classList.add("fade-out");
      setTimeout(()=>{ img.src=img.dataset.hover; img.classList.remove("fade-out"); img.classList.add("fade-in"); },200);
    }
  });
  document.addEventListener("mouseout", e => {
    if(e.target.tagName==="IMG" && e.target.dataset.main){
      const img = e.target;
      img.classList.add("fade-out");
      setTimeout(()=>{ img.src=img.dataset.main; img.classList.remove("fade-out"); img.classList.add("fade-in"); },200);
    }
  });
  
  /* INIT */
  renderProducts();
  
  /* CART FUNCTIONALITY */
  const cartBtn = document.getElementById("cartBtn");
  const cartDropdown = document.getElementById("cartDropdown");
  const cartItemsContainer = cartDropdown.querySelector(".cart-items");
  const cartTotalEl = document.getElementById("cartTotal");
  let cart = [];
  
  /* TOGGLE CART */
  cartBtn.addEventListener("click", () => cartDropdown.classList.toggle("open"));
  
  /* ADD TO CART */
  document.addEventListener("click", e => {
    if(e.target.classList.contains("btn")){
      const card = e.target.closest(".card");
      const name = card.querySelector("h4").textContent;
      const price = parseFloat(card.querySelector(".price").childNodes[0].textContent.replace("$",""));
      const imgSrc = card.querySelector("img").src;
      cart.push({name, price, imgSrc});
      renderCart();
    }
  });
  
  /* REMOVE ITEM */
  cartItemsContainer.addEventListener("click", e => {
    if(e.target.classList.contains("remove-item")){
      const index = e.target.dataset.index;
      cart.splice(index,1);
      renderCart();
    }
  });

  
  
  /* RENDER CART */
  function renderCart(){
    cartItemsContainer.innerHTML = "";
    let total = 0;
    cart.forEach((item,i)=>{
      total += item.price;
      cartItemsContainer.innerHTML += `
        <div class="cart-item">
          <img src="${item.imgSrc}" width="50" alt="${item.name}">
          <span>${item.name} - $${item.price}</span>
          <button class="remove-item" data-index="${i}">X</button>
        </div>
      `;
    });
    cartTotalEl.textContent = total.toFixed(2);
  }
  


  