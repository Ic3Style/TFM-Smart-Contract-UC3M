 const orderForm = document.querySelector("#orderForm")

 orderForm.addEventListener("submit", e => {
    e.preventDefault()

    console.log(
        orderForm["id_stock"].value, orderForm["num_stock"].value
    )
    

    App.createOrder( orderForm["id_stock"].value, orderForm["num_stock"].value);
 })

