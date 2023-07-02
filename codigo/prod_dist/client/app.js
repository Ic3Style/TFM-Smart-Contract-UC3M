App = {

    contracts: {},
    
    init: async () => {
        console.log('Loaded')
        await App.loadEthereum()
        await App.loadAccount()
        await App.loadContracts()
        App.render()
        App.renderOrders()
        App.renderItems()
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
        console.log(accounts)
        App.account = accounts[0]
    },

    loadContracts: async () => {

        const res = await fetch("MainContract.json")
        const MainContractJSON = await res.json()
        console.log('Contratos cargados a Metamask')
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

        for(let i = 1; i <= orderCounterNum; i++){
            const order = await App.MainContract.Orders(i)

            console.log(order)
        }


        console.log(orderCounterNum)
    },

    renderItems: async () => {

        const itemCounter = await App.MainContract.itemCounter
        //const itemCounterNum = itemCounter.toNumber()

        console.log(itemCounter)

        /*for(let i = 1; i <= 20; i++){
            const Item = await App.MainContract.Items(i)

            console.log(Item)
        }*/

    },

    createOrder: async (stock, num) => {
        const result = await App.MainContract.createOrder(stock, num, {
            from: App.account
        })
        console.log(result.logs[0].args)
    }

}

App.init()