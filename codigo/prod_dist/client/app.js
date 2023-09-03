App = {
    
    contracts: {},
    
    init: async () => {
        console.log('Loaded')
        await App.loadEthereum()
        await App.loadAccount()
        await App.loadContracts()
        App.render()
        await App.renderItems()
        App.renderOrders()
    },

    loadEthereum: async () => {

        if(window.ethereum) {
            console.log('Ethereum existe')
            App.web3Provider = window.ethereum
            await window.ethereum.request({method: 'eth_requestAccounts'})
        } else if(window.web3) {
            web3 = new Web3(window.web3.currentProvider)
        }
        else {
            console.log('No se ha encontrado un browser ethereum. Prueba instalando Metamask')
        }
    },

    loadAccount: async () => {
        const accounts = await window.ethereum.request({method: 'eth_requestAccounts'})
        console.log("Accounts Loaded:")
        console.log(accounts)
        App.account = accounts[0]
    },

    loadContracts: async () => {

        const res = await fetch("MainContract.json")
        const MainContractJSON = await res.json()
        console.log('Contratos cargados a Metamask:')
        console.log(MainContractJSON)

        App.contracts.MainContract = TruffleContract(MainContractJSON)

        App.contracts.MainContract.setProvider(App.web3Provider)

        App.MainContract = await App.contracts.MainContract.deployed()

    },

    render: () => {
        document.getElementById("wallet_id").innerText = App.account
    },

    renderOrders: async () => {
        const orderCounter = await App.MainContract.orderCounter()
        const orderCounterNum = orderCounter.toNumber()
        console.log("Orders created: ")

        //const ownerAccount = await App.account
        //console.log("ownerAccount: " +ownerAccount)

        let html = ''
        let html2 = ''

        for(let i = 1; i <= orderCounterNum; i++){
            const order = await App.MainContract.Orders(i)

            const orderId = order[0]
            const orderOwner = order[1]

            //console.log("ownerOrder: " +orderOwner)

            const orderIdStock = order[2]
            const orderNum = order[3]
            const orderState = order[4]
            const orderCreatedAt = order[5]
            const orderDone = order[6] 

            const itemName = await App.renderName(orderIdStock)
            const date = await App.renderDate(orderCreatedAt)
            

            //if(orderOwner == ownerAccount){}
            //<span>Owner: ${orderOwner}</span>
            let OrderElement = `
            <div class = "card rounded-1 mb-2 order">
                <span class = "titulo">Order ID: ${orderId}</span>

                <span class = "titulo">${itemName} </span>

                <span class = "titulo">Unidades: ${orderNum}</span>
                <span class = "titulo">Estado: ${orderState} </span>
                <span class = "titulo">Creado: ${date} </span>
            </div>
        `   
            if(orderDone)
            html2 += OrderElement
            else
            html += OrderElement;
            //<img class = "img_item" src = {${img_ladrillo}} 
            //console.log(order)
        }
        
        
        
        document.querySelector('#orderList').innerHTML = html;
        document.querySelector('#orderListDone').innerHTML = html2;

        console.log("Orders counter: ")
        console.log(orderCounterNum)
    },

    renderName: async (id) => { 
        const item = document.querySelector("#item-"+id)
        const itemName = item.children[0].innerHTML

        return itemName
    },

    renderDate: async (timestamp) => {

        const date = new Date(timestamp * 1000);


        const year = date.getFullYear();
        const month = date.getMonth() + 1; 
        const day = date.getDate();
        const hour = date.getHours();
        const minute = date.getMinutes();
        const second = date.getSeconds();
        
        const formattedDate = `${day}/${month}/${year} ${hour}:${minute}:${second}`;

        return formattedDate;
    },

    getUrlIMG: (id) => {
        const imageUrls = {
            0: "./img/ladrillo_600x600.png",
            4: "./img/azulejo.jpg",
            1: "./img/bloque_cemento.png",
            2: "./img/bloque_hormigon.jpg",
            13: "./img/contrachapado.jpg",
            19: "./img/grava.jpg",
            17: "./img/herramientas.jpg",
            7: "./img/aislante_termico.jpg",
            16: "./img/pegamento.png",
            9: "./img/piedras.jpg",
            3: "./img/pintura.jpg",
            12: "./img/placa_hierro.jpg",
            11: "./img/puerta.jpg",
            5: "./img/tableros_madera.jpg",
            15: "./img/teja.jpg",
            18: "./img/tela_asfaltica.jpg",
            8: "./img/tornillo.jpg",
            14: "./img/tubo_cobre.jpg",
            6: "./img/tubos_pvc.jpg",
            10: "./img/ventana.jpg"
        };
    
        return imageUrls[id] || ""; // Devuelve la URL de la img o una cadena vacía si no se encuentra
    },

    renderItems: async () => {

        const itemCounter = await App.MainContract.itemCounter()
        const itemCounterNum = itemCounter.toNumber()

        console.log("Item counter: " + itemCounterNum)

        let html = ''

        for(let i = 0; i <= 19; i++){
            const Item = await App.MainContract.Items(i)

            const ItemId = Item[0]
            const ItemName = Item[1]
            const ItemStock = Item[2]
            const ItemPrice = Item[3]

            const itemElementId = `item-${ItemId}`;
            const urlImg = App.getUrlIMG(ItemId);

            let ItemElement = `
                <div id="${itemElementId}" class = "card rounded-1 mb-2 item" onclick="handleItemClick(${ItemId})">
                    <span class = "titulo">${ItemName}</span>
                    <img class = "img_item" src="${urlImg}" alt="img_item" />
                    <span>Stock: ${ItemStock} uds</span>
                    <span>Precio: ${ItemPrice} €</span>
                </div>
            `

            html += ItemElement;
            //console.log(Item)
        }

        document.querySelector('#itemList').innerHTML = html;

    },

    createOrder: async (stock, num) => {
        const result = await App.MainContract.createOrder(stock, num, {
            from: App.account
        })
        console.log("Order created: ")
        console.log(result.logs[0].args)

        App.reloadPage()
    },

    changeOrderStatus: async (orderID) => {
        const result = await App.MainContract.changeOrderStatus(orderID, {
            from: App.account
        })
        console.log("Status changed")

        App.reloadPage()
    },

    getEthEurRate: async () =>  {
        const apiUrl = 'https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=eur';
      
        try {
          const response = await fetch(apiUrl);
          const data = await response.json();
          const ethEurRate = data.ethereum.eur;
          return ethEurRate;
        } catch (error) {
          console.error('Error fetching ETH/EUR rate:', error);
          return null;
        }
      },

    reloadPage : () => {
    // Usar setTimeout dentro de la función de flecha
    setTimeout(() => {
        location.reload();
    }, 2000); // Espera 3 segundos antes de recargar
    }


}

App.init()