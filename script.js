// document.addEventListener("DOMContentLoaded", function () {

//     const myProducts = [
//         { name: 'Leather Handbag', price: $350, img: '' },
//         { name: 'Smart Watch', price: $230, img: '' },
//         { name: 'Android Phone', price: $790, img: '' },
//         { name: 'Headphones', price: $150, img: '' }
//     ];

//     const homeSection = document.getElementById('homeSection');
//     const cartSection = document.getElementById('cartSection');
//     const goCart = document.getElementById('goCart');
//     const goHome = document.getElementById('goHome');
//     const searchBox = document.getElementById('searchBox');

//     MyUI.showItems(myProducts);
//     MyUI.updateNum();

//     window.addItem = function (id) {
//         let cart = MyStorage.get();
//         let item = findItem(cart, id);
//         if (item) { item.qty++; }
//         else { let product = myProducts.find(p => p.id === id); cart.push({ ...product, qty: 1 }); }
//         MyStorage.save(cart);
//         MyUI.updateNum();
//         MyUI.popup();
//     }

//     window.delItem = function (i) {
//         let cart = MyStorage.get();
//         cart.splice(i, 1);
//         MyStorage.save(cart);
//         MyUI.showCart();
//         MyUI.updateNum();
//     }

//     window.incQty = function (i) {
//         let cart = MyStorage.get();
//         cart[i].qty++;
//         MyStorage.save(cart);
//         MyUI.showCart();
//         MyUI.updateNum();
//     }

//     window.decQty = function (i) {
//         let cart = MyStorage.get();
//         if (cart[i].qty > 1) cart[i].qty--;
//         MyStorage.save(cart);
//         MyUI.showCart();
//         MyUI.updateNum();
//     }

//     searchBox.addEventListener('input', function () {
//         let val = this.value.toLowerCase();
//         let filtered = myProducts.filter(p => p.name.toLowerCase().includes(val));
//         MyUI.showItems(filtered);
//     });

//     goCart.addEventListener('click', function (e) {
//         e.preventDefault();
//         homeSection.classList.add('hide');
//         cartSection.classList.remove('hide');
//         MyUI.showCart();
//     });

//     goHome.addEventListener('click', function (e) {
//         e.preventDefault();
//         cartSection.classList.add('hide');
//         homeSection.classList.remove('hide');
//     });

//     let slides = [
//         'jumia/4103.jpg',
//         'jumia/images (2).jpg',
//         'jumia/4137.jpg',
//     ];

//     let sliderBox = document.querySelector('.sliderBox');
//     sliderBox.innerHTML = slides.map((s, i) => `<img src="${s}" class="slideImg ${i === 0 ? 'show' : ''}">`).join('');

//     let index = 0;
//     let slideImgs = document.querySelectorAll('.slideImg');

//     setInterval(() => {
//         slideImgs[index].classList.remove('show');
//         index = (index + 1) % slideImgs.length;
//         slideImgs[index].classList.add('show');
//     }, 3000);

// });

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}