const inputs = Array.from(document.querySelectorAll(".form-control"));
const addBookMark = document.querySelector(".bookMarkForm");
const tableData = document.querySelector(".sites-data");
const removeAllBtn = document.querySelector(".removeAll");
const searchInput = document.querySelector(".search-input");
const updateBtn = document.querySelector(".update");
const addBtn = document.querySelector(".add");
const table = document.querySelector(".table");
let editIndex =0;

let sites= JSON.parse(localStorage.getItem("sites")) || [];


const validateSiteName=()=>{
    regex = /^[A-Z][a-zA-Z]{2,}$/;
   if(!regex.test(inputs[0].value)){
      inputs[0].classList.add("is-invalid");
      inputs[0].classList.remove("is-valid");
      document.querySelector(".error-name").classList.remove("d-none");
      return false;
   }
   else{
      inputs[0].classList.add("is-valid");
      inputs[0].classList.remove("is-invalid");
      document.querySelector(".error-name").classList.add("d-none");
      return true;
   }
}

const validateUserEmail=()=>{
   const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
   if(!regex.test(inputs[2].value)){
      inputs[2].classList.add("is-invalid");
      inputs[2].classList.remove("is-valid");
      document.querySelector(".error-email").classList.remove("d-none");
      return false;
   }
   else{
      inputs[2].classList.add("is-valid");
      inputs[2].classList.remove("is-invalid");
      document.querySelector(".error-email").classList.add("d-none");
      return true;
   }
}

const validateUserPass=()=>{
   const regex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
   if(!regex.test(inputs[3].value)){
      inputs[3].classList.add("is-invalid");
      inputs[3].classList.remove("is-valid");
      document.querySelector(".error-pass").classList.remove("d-none");
      return false;
   }
   else{
      inputs[3].classList.add("is-valid");
      inputs[3].classList.remove("is-invalid");
      document.querySelector(".error-pass").classList.add("d-none");
      return true;
   }
}

inputs[0].addEventListener("input" , validateSiteName);
inputs[2].addEventListener("input" , validateUserEmail);
inputs[3].addEventListener("input" , validateUserPass);


 addBookMark.addEventListener("submit", (e)=>{
   e.preventDefault();
   let isValid = true;

   if(!validateSiteName() || !validateUserEmail() || !validateUserPass()){
      isValid=false;
   }

   if(isValid == false) return;

   console.log(addBtn.textContent);
   if(addBtn.textContent==="Add"){
      addNewSite();
   }
   else{
      updateContent();
   }
 })


const addNewSite = ()=>{

    
    const site={
        siteName : inputs[0].value,
        siteUrl : inputs[1].value,
        userEmail : inputs[2].value,
        userPass : inputs[3].value
    }

    console.log(site);
    sites.push(site);
    localStorage.setItem("sites",JSON.stringify(sites));
    console.log(sites);
    addBookMark.reset();
    printSiteInfo();


}
 const printTableData=(array)=>{
   console.log(array);
      const result =  array.map((site , index)=>{
        return `<tr>
        <td><svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path fill="#8ec9dc" d="M192 64C156.7 64 128 92.7 128 128L128 544C128 555.5 134.2 566.2 144.2 571.8C154.2 577.4 166.5 577.3 176.4 571.4L320 485.3L463.5 571.4C473.4 577.3 485.7 577.5 495.7 571.8C505.7 566.1 512 555.5 512 544L512 128C512 92.7 483.3 64 448 64L192 64z"/></svg>
           ${index}</td>
        <td>${site.siteName}</td>
        <td>${site.siteUrl}</td>
        <td>${site.userEmail}</td>
        <td>${site.userPass}</td>
        <td>
        <button type="button" class="btn btn-danger" onclick='deleteBookMark(${index})'>Delete</button>
        <button type="button" class="btn btn-primary " onclick='editBookMark(${index})'>Edit</button>
        </td>
        </tr>`
    }).join(' ');
    tableData.innerHTML=result;
 }

const printSiteInfo =()=>{
    if(sites.length===0){
    table.classList.add("d-none");
    searchInput.classList.add("d-none");
}
else{
    table.classList.remove("d-none");
    searchInput.classList.remove("d-none");
}
   printTableData(sites);
}
 printSiteInfo();

 const deleteBookMark = (index)=>{
    sites.splice(index,1);
    localStorage.setItem("sites" , JSON.stringify(sites));
    printSiteInfo();
 }

 const editBookMark = (index )=>{
   editIndex=index;
    inputs[0].value= sites[index].siteName;
    inputs[1].value= sites[index].siteUrl;
    inputs[2].value= sites[index].userEmail;
    inputs[3].value= sites[index].userPass;
    console.log(index);


   addBtn.textContent="Update";

    
       
 }

 const updateContent =()=>{

        sites[editIndex].siteName=inputs[0].value;
        sites[editIndex].siteUrl=inputs[1].value;
        sites[editIndex].userEmail=inputs[2].value;
        sites[editIndex].userPass=inputs[3].value;
        
        localStorage.setItem("sites",JSON.stringify(sites));
        addBookMark.reset();
        printSiteInfo();
        addBtn.textContent="Add";

 }



 
 removeAllBtn.addEventListener("click", ()=>{
    
    localStorage.removeItem("sites");
    sites=[];
    printSiteInfo();
 })

 searchInput.addEventListener("input", ()=>{
    const filterText = searchInput.value.toLowerCase();
    const filterSites = sites.filter((site)=>{
       return  site.siteName.toLowerCase().includes(filterText);
    })

  printTableData(filterSites);
    
 });

