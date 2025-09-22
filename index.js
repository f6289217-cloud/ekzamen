// let API = "https://dummyjson.com/products"
// let a2 = document.querySelector(".fadil")

// async function getUsers(){
    
//     try {
//         const res = await fetch(API)
//         const data = await res.json()
        
//         console.log(data);
//         a2.innerHTML = data.products.map((item) => {
//             return `<div class="card">
//             <img src="${item.images}" alt=""/>
            
//            <h1>${item.title}</h1>
         
//            <p>${item.brand}</p>
         
//                    <h3>${item.category}</h3>
              
//                      <h4>$${item.price}</h4>

               
              

           
//             </div>`
//         }).join("")
//     } catch (error1) {
//         console.log(error1);
        
//     }
// }
    
// getUsers()





// let API = "https://dummyjson.com/products"
// let a2 = document.querySelector(".fadil")

// async function getUsers(){
    
//     try {
//         const res = await fetch(API)
//         const data = await res.json()

//         console.log(data);
//         fadil.innerHTML = data.map((item) => {
//             return `<div class="card">
//             <img src="${item.images}" alt=""/>
//             <div class="card-text">
//            <h1>${item.title}</h1>
//            </div>
//            <div class="card-text1">
//            <p>${item.brand}</p>
//            </div>
//               <div class="card-text2">
//                    <h3>${item.category}</h3>
//                 </div>
//               <div class="card-text3">
//                      <h1>$${item.price}</h1>

//                 </div>
              

           
//             </div>`
//         }).join("")
//     } catch (error1) {
//         console.log(error1);
        
//     }
// }
    
// getUsers()

// let API ="https://dummyjson.com/products"
// let jol = document.querySelector(".jol")


// async function getService() {

//     try {
//         const res = await fetch(API)
//         const data = await res.json()

//         console.log(data);

//        jol.innerHTML = data.products.map((item) => {
//             return `<div class="card">
//             <img src="${item.thumbnail}" alt="" />
//             <div class="card-text">
//                 <h5>${item.title}</h5>
//                 <p>${item.price}</p>
//             </div>
//             <div class="card-btns">
//                 <button id"box" onclick="openModal('${item.id}')" class="update">ADD TO CART</button>
//             </div>

//        </div> `
//         }).join("")

//     } catch (error) {

//     }

// }
// getService()




let API ="https://dummyjson.com/products"
let jol = document.querySelector(".var")


async function getService() {

    try {
        const res = await fetch(API)
        const data = await res.json()

        console.log(data);

       jol.innerHTML = data.products.map((item) => {
            return `<div class="card">
            <img src="${item.thumbnail
}" alt="" />
           
            <div class="card-btns">
                <button id"box" onclick="openModal('${item.id}')" class="update">ADD TO CART</button>
            </div>
 <div>
                <h5>${item.brend}</h5>
                <h2>${item.category}</h2>
                 <p>${item.price}</p>
            </div>
       </div> `
        }).join("")

    } catch (error) {

    }

}
getService()