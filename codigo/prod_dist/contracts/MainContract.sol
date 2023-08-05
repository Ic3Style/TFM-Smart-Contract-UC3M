// SPDX-License-Identifier: MIT
pragma solidity ^0.8.6;

contract MainContract {
    uint256 public orderCounter = 0;
    uint256 public itemCounter = 0;

    struct Order {
        uint256 id;
        address owner;
        uint256 id_stock;
        uint256 num;
        string state;
        uint256 createdAt;
        bool done;
    }

    event OrderCreated(
        uint256 id,
        address owner,
        uint256 id_stock,
        uint256 num,
        string state,
        uint256 createdAt,
        bool done
    );
    event LogMessage(string message);

    struct Item {
        uint256 id_stock; //Identificador único del producto
        string name; //Nombre del producto
        uint256 stock; //Stock disponible del producto
        uint256 price; //Precio unitario del producto (euros)
    }

    event OrderToggledDone(uint256 id, bool done);
    event StockCheckFailed(uint256 _id_stock, uint256 _num);

    mapping(uint256 => Order) public Orders;
    mapping(uint256 => Item) public Items;

    constructor() {
    //createOrder(1, 1);
    
    // Agregar 20 Items de Material de Construcción
    createItem("Ladrillos (19x6x9 cm)", 10000, 1); // Ejemplo: 10000 ladrillos a 0.5 euros cada uno
    createItem("Bloque de cemento (40x10x20 cm)", 5000, 2); 
    createItem("Bloque de hormigon", 5000, 3); 
    createItem("Pintura Ganache (l)", 1000, 5);
    createItem("Azulejos (30x30x1 cm)", 6000, 1);
    createItem("Tableros de madera (50x50x1 cm)", 3000, 3);
    createItem("Tubos de PVC (m)", 1000, 2);
    createItem("Aislante termico (20x20x2 cm)", 1000, 5);
    createItem("Tornillos x10 (5 cm)", 20000, 1);
    createItem("Piedras (20x20x20 cm)", 10000, 1);
    createItem("Ventanas (200x100x10 cm)", 500, 30);
    createItem("Puertas (100x200x7 cm)", 400, 50);
    createItem("Placa de hierro (50x50x1 cm)", 800, 10);
    createItem("Madera contrachapada (40x40x1 cm)", 2000, 6);
    createItem("Tuberias de cobre (m)", 300, 6);
    createItem("Tejas (22x14x1)", 10000, 1);
    createItem("Pegamento industrial (l)", 500, 10);
    createItem("Set de herramientas", 100, 50);
    createItem("Tela asfaltica (50x50x1 cm)", 500, 12);
    createItem("Grava (kg)", 2000, 1);
    }


    function createOrder(uint256 _id_stock, uint256 _num)
        public
    {
        if (!checkStock(_id_stock, _num)) {
            emit StockCheckFailed(_id_stock, _num); //FALTA IMPLEMENTAR QUE ESCUCHE EL EVENTO Y LO MUESTRE POR PANTALLA
            emit LogMessage("Stock Insuficiente");
            return;
        }
        orderCounter++;
        Orders[orderCounter] = Order(
            orderCounter,
            msg.sender,
            _id_stock,
            _num,
            "Nuevo",
            block.timestamp,
            false
        );
        emit OrderCreated(
            orderCounter,
            msg.sender,
            _id_stock,
            _num,
            "Nuevo",
            block.timestamp,
            false
        );

        updateStock(_id_stock, _num);
    }

    function toggleDone(uint256 _id) public {
        Order memory _order = Orders[_id];
        _order.done = !_order.done;
        Orders[_id] = _order;
        emit OrderToggledDone(_id, _order.done);
    }

    function createItem(string memory _name, uint256 _stock, uint256 price) public {
        Items[itemCounter] = Item(
            itemCounter,
            _name,
            _stock,
            price
        );

        itemCounter++;
    }

    function checkStock(uint256 _id_stock, uint256 _num) public returns (bool) {
        Item memory itemAux = Items[_id_stock];
        uint256 stockAux = itemAux.stock;
        emit LogMessage("Entrando en funcion checkStock");


        if (_num > stockAux) {
            return false;
        }

        return true;
    }

    function updateStock(uint256 _id_stock, uint256 _num) internal {
        Item storage itemAux = Items[_id_stock];
        itemAux.stock -= _num;
        Items[_id_stock] = itemAux;
    }

    function changeOrderStatus(uint256 _orderId) public returns (bool){
        if(orderCounter < _orderId || _orderId < 0){
            emit LogMessage("Order ID out of bounds");
            return false;
        }

        Order storage orderAux = Orders[_orderId];
        string memory newState;
        string memory currentState = orderAux.state;
        
        
        if (keccak256(abi.encodePacked(currentState)) == keccak256(abi.encodePacked("Nuevo"))) {
            newState = "Confirmando pedido";
        } else if (keccak256(abi.encodePacked(currentState)) == keccak256(abi.encodePacked("Confirmando pedido"))) {
            newState = "En almacen";
        } else if (keccak256(abi.encodePacked(currentState)) == keccak256(abi.encodePacked("En almacen"))) {
            newState = "En camino";
        } else if (keccak256(abi.encodePacked(currentState)) == keccak256(abi.encodePacked("En camino"))) {
            newState = "Entregado";
            orderAux.done = true;
        } else {
            emit LogMessage("Invalid state");
            return false;
        }

        orderAux.state = newState;
        Orders[_orderId] = orderAux;
        return true;
    }

}


