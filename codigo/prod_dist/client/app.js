App = {

    contracts: {},
    
    init: () => {
        console.log('Loaded')
        App.loadEthereum()
        App.loadAccount()
        App.loadContracts()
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

    createOrder: async (stock, num) => {
        const result = await App.MainContract.createOrder(stock, num, {
            from: App.account
        })
        console.log(result.logs[0].args)
    }

}

App.init()