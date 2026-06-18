const productsContainer = document.querySelector(".productsContainer");
const cartsContainer = document.querySelector(".cartsContainer");
const feedBack = document.querySelector(".feedBack");
const totalPrice = document.querySelector("#total");
const clearBt = document.querySelector(".clearBt");
const sortBt = document.querySelector(".sortBt");
const products = [
  {
    id: 1,
    product: "Laptop",
    price: 50000,
  },
  {
    id: 2,
    product: "Phone",
    price: 30000,
  },
  {
    id: 3,
    product: "Tablet",
    price: 25000,
  },
  {
    id: 4,
    product: "SmartWatch",
    price: 5000,
  },
  {
    id: 5,
    product: "HeadPhones",
    price: 1000,
  },
];

const Cart = [];

products.forEach(function (value) {
  const { product, id, price } = value;
  const productRow = `
        <div class="productRow">
          <p>${value.product} - ${value.price}</p>
          <button onClick="addToCart(${id})">Add To Cart</button>
        </div>
  `;
  productsContainer.insertAdjacentHTML("beforeend", productRow);
});

function addToCart(id) {
  const addId = products.find(function (laxman) {
    return laxman.id === id;
  });

  const isAvailable = Cart.some((nawin) => {
    feedBackMsg(`${nawin.product} is Already Adedd`, `fail`);
    return nawin.id === id;
  });

  if (isAvailable) {
    return;
  }

  const { product, id: num, price } = addId;
  Cart.push(addId);
  // console.log(Cart);

  const cartRow = `<div class="productRow">
          <p>${product} - ${price}</p>
          <button onClick="removeFromCart(${id})">Remove</button>
        </div>`;
  cartsContainer.insertAdjacentHTML("beforeend", cartRow);
  feedBackMsg(`${product} is Adedd`, `pass`);
  renderDetails();
}

function renderDetails() {
  cartsContainer.innerHTML = "";
  Cart.forEach(function (value) {
    const { id, product, price } = value;
    const cartRow = `<div class="productRow">
          <p>${product} - ${price}</p>
          <button onClick="removeFromCart(${id})">Remove</button>
        </div>`;
    cartsContainer.insertAdjacentHTML("beforeend", cartRow);
  });
  let totalAmount = 0;
  for (let i = 0; i < Cart.length; i++) {
    totalAmount += Cart[i].price;
  }
  totalPrice.textContent = `₹ : ${totalAmount}`;
}

function removeFromCart(id) {
  const product = Cart.find((product) => {
    return product.id === id;
  });
  // const updatedCart = Cart.filter((value) => {
  //   return value.id !== id;
  // });
  // console.log(updatedCart);
  // Cart = updatedCart;
  const productIndex = Cart.findIndex((value) => value.id !== id);
  Cart.splice(productIndex, 1);
  renderDetails();
  feedBackMsg(`${product.product} is Cleared`, "fail");
}

let timerId;
function feedBackMsg(msg, type) {
  clearTimeout(timerId);
  feedBack.style.display = `block`;
  if (type === `pass`) {
    feedBack.style.backgroundColor = `green`;
  }
  if (type === `fail`) {
    feedBack.style.backgroundColor = `red`;
  }
  feedBack.textContent = msg;
  timerId = setTimeout(() => {
    feedBack.style.display = `none`;
  }, 2000);
}

clearBt.addEventListener("click", () => {
  Cart.length = 0;
  renderDetails();
  feedBackMsg(`Cart is Cleared`, `pass`);
});

sortBt.addEventListener("click", () => {
  Cart.sort(function (a, b) {
    return a.price - b.price;
  });
  renderDetails();
  feedBackMsg(`Cart Is Sorted By Price`, `pass`);
});
