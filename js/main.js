var productNameInput = document.getElementById("productName");
var productUrlInput = document.getElementById("ProductUrl");

var addBtnElement = document.getElementById("addBtn");
var updateBtnElement = document.getElementById("updateBtn");

var updateIndex;
var productList = [];


if (localStorage.getItem("productList")) {
  productList = JSON.parse(localStorage.getItem("productList"));
  displayProduct(productList);
}


function addProduct(){
 
  if( isproductinputsValid(productRegex.productNameRegex,productNameInput)&&
  isproductinputsValid(productRegex.productUrlRegex,productUrlInput) ){
     var product = {
    name : productNameInput.value,
    url : productUrlInput.value,
  };
  productList.push(product);

  localStorage.setItem("productList", JSON.stringify(productList));


displayProduct(productList);


resetAllInput()

  }
  else{
    Swal.fire({
  icon: "error",
  
  title: "Site URL must be a valid one:",
  text: "Something went wrong!",
  
});
  }


}

function displayProduct(tarrgetArray){
  var cartona = "";
  for(var i=0; i < tarrgetArray.length ; i++ ){

    cartona += `

    <tr>
            <td>${i+1}</td>
            <td>${tarrgetArray[i].name}</td>
            <td>
                    <button class="btn btn-visit  px-4 py-2 btn-warning text-light"> <a href="${ tarrgetArray[i].url }" class="d-flex justify-content-center align-items-center mx-auto "> <i class="fa-solid me-1 fa-eye"></i> visit</a></button>
            </td>

             <td>
              <button  onclick="setDataToAllInput(${ tarrgetArray.length < productList.length ? tarrgetArray[i].oldIndex : i  })" class="btn px-4 py-2 btn-info text-light">  update</button>
            </td>

            <td>
              <button onclick="deleteProduct(${ tarrgetArray.length < productList.length ? tarrgetArray[i].oldIndex : i })"  class="btn px-4 d-flex justify-content-center align-items-center mx-auto py-2 btn-danger text-light">  <span><i class="fa-regular fa-trash-can"></i></span> <span> Delete</span></button>
            </td>

          </tr>
    
    `;

  }
  document.getElementById("rowData").innerHTML = cartona;
}

function resetAllInput() {
  productNameInput.value = "";
  productUrlInput.value = "";


productNameInput.classList.remove("is-valid","is-invalid");
productUrlInput.classList.remove("is-valid","is-invalid");

}

function deleteProduct(index) {
  productList.splice(index, 1);

  localStorage.setItem("productList", JSON.stringify(productList));
  
// then display product arter deleting
  displayProduct(productList);
}

function setDataToAllInput(index) {
  updateIndex = index;
  productNameInput.value = productList[index].name;
  productUrlInput.value = productList[index].url;

  addBtnElement.classList.add("d-none");
  updateBtnElement.classList.remove("d-none");
}

function updateProduct() {
  productList[updateIndex].name = productNameInput.value;
  productList[updateIndex].url = productUrlInput.value;

  updateBtnElement.classList.add("d-none");
  addBtnElement.classList.remove("d-none")

  localStorage.setItem("productList",JSON.stringify(productList));

  displayProduct(productList);


  resetAllInput()

}


function searchproduct(searchInputElement){
  var searchValue = searchInputElement.value;
  var fiterProductList = [];

  for( var i=0; i < productList.length ; i++ ){
    if( productList[i].name.toLowerCase().includes(searchValue.toLowerCase()) ){
      productList[i].oldIndex = i;
      fiterProductList.push(productList[i]);
    }
  }

  displayProduct(fiterProductList);

}


var productRegex={
  productNameRegex : /[a-z]{3,}$/,
  productUrlRegex : /^.+\.(com|com[/])[\sa-z0-9_]{0,}$/, 
}

function isproductinputsValid(regex,productInputElement){
  if(regex.test(productInputElement.value)){
    console.log(  "valid"  );


    productInputElement.classList.add("is-valid");
    productInputElement.classList.remove("is-invalid");

    productInputElement.nextElementSibling.classList.replace("d-block","d-none");
    

    return true;
  }
  else{
    console.log(  "not-valid" );

    productInputElement.classList.add("is-invalid");
    productInputElement.classList.remove("is-valid");

     productInputElement.nextElementSibling.classList.replace("d-none","d-block");

    return false;
    
  }
}