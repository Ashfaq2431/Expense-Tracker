if(localStorage.getItem('data') === null){
    localStorage.setItem("data",JSON.stringify([]))
}

let data = JSON.parse(localStorage.getItem("data"))
console.log(data)
let current = null
/*need*/
let open_button = document.querySelector('.actions button')
let close_button = document.getElementById('close');
let add_button = document.getElementById('add')
let search_value = document.querySelector('.actions input')


/*event listener*/
open_button.addEventListener("click",open_popup)
close_button.addEventListener("click",close_popup )
add_button.addEventListener("click" , add)
search_value.addEventListener("keydown",(event) => {if(event.key === "Enter"){
    search(search_value);
}})


render(data);


/*functions*/

function open_popup(){
    let popup = document.querySelector('.back');
    popup.style.display = "block";
}

function close_popup(){
    let popup = document.querySelector('.back');
    popup.style.display = "none";
}

function render(arr){
        let trans_container = document.querySelector('.transaction-container');
        trans_container.innerHTML = ""
        arr.forEach(element => {
            let transaction = document.createElement('div');
            transaction.classList.add('transaction');
            let amount = element.amount;
            let catogry = element.catogry;
            let description = element.description;
            let id = element.id
            let details = `
                            <div class="content">
                                <h2>${amount}</h2>
                                <h3>${catogry}</h3>
                                <p>${description}</p>
                            </div>
                            <div class="transaction-buttons">
                                <button id="Edit" onclick="edit(${id})">Edit</button>
                                <button onclick="del(${id})">Delete</button>
                            </div>
                        `
            transaction.innerHTML = details
            trans_container.appendChild(transaction);
        });
        
        
}

function add(){
    let amt = document.querySelector('.amount input');
    let type = document.querySelector('input[name="type"]:checked');
    let desc = document.querySelector('.desc textarea');
    let id = Date.now();
    let catogry = document.querySelector('.catogry select')
    if(amt.value == '' || desc.value == ''){
        alert('kindly fill the values');
    }
    else if(current != null){
        data[current].amount = Number(amt.value);
        data[current].type = type.value;
        data[current].description = desc.value;
        data[current].catogry = catogry.value;
        localStorage.setItem('data',JSON.stringify(data));
        close_popup()
        current = null;
    }
    else{
        details = {
            "id":id,
            "amount":Number(amt.value),
            "type":type.value,
            "description":desc.value,
            "catogry": catogry.value
        }
        data.push(details)
        localStorage.setItem('data',JSON.stringify(data))
        close_popup();
    }
    amt.value = '';
    desc.value = '';
    render(data);
}

function edit(id){
    let amt = document.querySelector('.amount input');
    let type = document.querySelectorAll('input[name="type"]');
    let desc = document.querySelector('.desc textarea');
    let catogry = document.querySelector('.catogry select');
    let edit_trans = data.find(t => t.id === id);
    amt.value = edit_trans.amount;
    type.forEach(p => {
        if(p.value == edit_trans.type){
            p.checked = true;
        }
    })
    desc.value = edit_trans.description;
    catogry.value = edit_trans.catogry;
    current = data.findIndex( p => p.id === id);
    open_popup()
}

function del(id){
    let index = data.findIndex(p => p.id === id);
    data.splice(index,1);
    localStorage.setItem('data',JSON.stringify(data));
    render(data);
}

function search(desc){
    let matching = data.filter(
    p => p.description
        .toLowerCase()
        .includes(desc.value.toLowerCase())
);
    render(matching)
}

function filter(){
    let filter_value = document.getElementById('filter').value;
    if(filter_value == 'All'){
        render(data);
        return
    }
    
    let income_list = data.filter(p => p.type === filter_value);
    render(income_list)
}

function catogry(){
    let catogry_value = document.querySelector('.extra .Catogry').value;
    if(catogry_value == 'All'){
        render(data);
        return
    }
    let income_list = data.filter(p => p.catogry == catogry_value);
    render(income_list)
}

