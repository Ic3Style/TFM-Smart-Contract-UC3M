 const orderForm = document.querySelector("#orderForm")
 const statusForm = document.querySelector("#changeStatusForm")

 orderForm.addEventListener("submit", e => {
    e.preventDefault()

    console.log(
        orderForm["id_stock"].value, orderForm["num_stock"].value
    )
    

    App.createOrder( orderForm["id_stock"].value, orderForm["num_stock"].value);
 })

 statusForm.addEventListener("submit", e => {
    e.preventDefault()

    console.log(
        statusForm["id_order"].value
    )
    
    App.changeOrderStatus(statusForm["id_order"].value);
 })

