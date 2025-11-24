const form = document.getElementById("item-form");
const ul = document.getElementById("item-list");
// const item = document.getElementById("item-input").value;if this done after reload '  item =""  '

const formSubmit = (event) => {
          event.preventDefault();
            // const item = document.getElementById("item-input").value; 
            const item = document.getElementById("item-input");
            const newItem = item.value;
             if(item.value === "")
         {   alert("Please Enter data");   return;                  }
             const li = document.createElement("li");
             li.appendChild(document.createTextNode(newItem));
             const b1 = document.createElement("button");
             b1.classList.add('remove-item' , 'btn-link' , 'text-red');
             const i1 = document.createElement("i");
             i1.classList.add('fa-solid' , 'fa-xmark');
             b1.appendChild(i1);            
             li.appendChild(b1);

             ul.appendChild(li);
             item.value = "";
             console.log(item);
             

};

form.addEventListener("submit",formSubmit);
