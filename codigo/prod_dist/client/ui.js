 const orderForm = document.querySelector("#orderForm")
 const statusForm = document.querySelector("#changeStatusForm")
 const orderFormPOP = document.querySelector("#orderFormPOP")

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

 orderFormPOP.addEventListener("submit", e => {
    e.preventDefault()

    const itemID = document.querySelector("#popItemID").innerHTML

    console.log(
        "Creando pedido para Item: "+itemID
    )
    

    App.createOrder( itemID, orderFormPOP["num_stock"].value);
    closeModal();

 })

 async function handleItemClick(itemId) {

    const ethEurRate = await App.getEthEurRate();
    console.log('Tasa de conversión ETH/EUR:', ethEurRate); 

    const item = document.querySelector("#item-"+itemId);
    const itemName = item.children[0].innerHTML;
    const itemImgUrl = item.children[1].getAttribute("src");
    const itemStock = item.children[2].innerHTML;
    const itemPrice = item.children[3].innerHTML;

    const auxItemPrice = parseInt(itemPrice.slice(8, -2))

    const ethPrice = (auxItemPrice/ethEurRate).toFixed(6)

    //Llamada a la función para obtener la tasa de conversión



    /*
    let htmlPopUP = `
        <div id="popOrder" class = "card rounded-0 mb-2 item" ">
            <span>${itemName}</span>
            <span>Stock Disponible: ${itemStock}</span>
            <span>Precio Unitario: ${itemPrice}</span>
        </div>
        `
    */

    document.querySelector('#popItemID').innerHTML = itemId;
    document.querySelector('#popItemName').innerHTML = itemName;

    const popItemImg = document.querySelector('#popItemImg');
    popItemImg.setAttribute("src", itemImgUrl);

    document.querySelector('#popItemStock').innerHTML = "Stock Disponible: "+itemStock.slice(6);
    document.querySelector('#popItemPrice').innerHTML = "Precio Unitario: "+itemPrice.slice(7) +" / "+ethPrice +" ETH";
    
    console.log(`Se hizo clic en el elemento con ID: ${itemId}`);

    
    //console.log(item);
    openModal()

}

function openModal() {
    document.getElementById('popUPBG').style.display = 'flex';
  }
  
function closeModal() {
    document.getElementById('popUPBG').style.display = 'none';
 }

