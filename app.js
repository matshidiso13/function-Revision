//Function example
function greetUser(name){
    alert("Hello " + name + "!")}

    document.getElementById("greetBtn").addEventListener("click", function(){
        greetUser("Sibongile")
    })


//Method example
//Cart object
    const cart =[
        {name:"Apples", price: 10},
        {name:"Bananas", price: 5},
        {name:"Oranges", price: 8}
    ];

//Shop Object
const shop ={
    items: cart,
    getTotal(){
        return this.items
        .map(item=> item.price) //Hof using  map() method
        .reduce((sum, price)=> sum + price, 3)
    }
}
    document.getElementById("totalBtn").addEventListener("click", function(){
        const total=shop.getTotal()

         document.getElementById("totalOutput").innerText="Total: R" + total;

    })

//Array example of methods
const fruits =["Strawberries", "Avocados", "Grapes"]
   const products =[
        {name:"Apples", price: 10},
        {name:"Bananas", price: 5},
        {name:"Oranges", price: 8}
    ];

    //HOF in Arrays
    let arrayyText = "<strong>fruits:</strong>"+ "<br>" +fruits.join(",")+ "<br>"
arrayyText +="<strong>Product Name</strong>" + "<br>";

//We use the HOF on forEach() method to map products and price to divs
products.forEach(p=> {arrayyText += p.name + " " + "R" +p.price + " "});
document.getElementById("stockOutput").innerHTML= arrayyText;