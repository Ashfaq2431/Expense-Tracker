if(localStorage.getItem('data') === null){
    localStorage.setItem("data",JSON.stringify([]))
}

let data = JSON.parse(localStorage.getItem("data"))
console.log(data)

/*need*/
let open_button = document.querySelector('.actions button')
let close_button = document.getElementById('close');
let add_button = document.getElementById('add')

/*event listener*/
open_button.addEventListener("click",open_popup)
close_button.addEventListener("click",close_popup )
add_button.addEventListener("click" , add)
render()


/*functions*/

function open_popup(){
    let popup = document.querySelector('.back');
    popup.style.display = "block";
}

function close_popup(){
    let popup = document.querySelector('.back');
    popup.style.display = "none";
}

function render(){
        let income_div = document.querySelector('.income h2');
        let expense_div = document.querySelector('.expense h2');
        let balance_div = document.querySelector('.balance h2');
        let income = data.filter(t => t.type === "Income").reduce((sum,t) => sum + t.amount,0)
        let expense = data.filter(t => t.type === "Expense").reduce((sum,t) => sum + t.amount,0)
        let balance = income - expense
        income_div.innerHTML = `${income}`
        expense_div.innerHTML = `${expense}`
        balance_div.innerHTML = `${balance}`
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
    amt.value = ''
    desc.value = ''
    render()
}




