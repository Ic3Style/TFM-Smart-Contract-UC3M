// SPDX-License-Identifier: MIT
pragma solidity ^0.8.6;

contract MainContract {
    uint256 public orderCounter = 0;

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

    struct Item {
        uint256 id_stock; //Identificador único del producto
        string name; //Nombre del producto
        uint256 stock; //Stock disponible del producto
        uint256 price; //Precio unitario del producto (euros)
    }

    event OrderToggledDone(uint256 id, bool done);

    mapping(uint256 => Order) public Orders;
    mapping(uint256 => Item) public Items;

    constructor() {
    createOrder(1, 1);
    
    // Agregar 20 Items de Material de Construcción
    createItem(1, "Ladrillos (19x6x9 cm)", 10000, 1); // Ejemplo: 10000 ladrillos a 0.5 euros cada uno
    createItem(2, "Bloque de cemento (40x10x20 cm)", 5000, 2); 
    createItem(3, "Bloque de hormigon", 5000, 3); 
    createItem(4, "Pintura Ganache (l)", 1000, 5);
    createItem(5, "Azulejos (30x30x1 cm)", 6000, 1);
    createItem(6, "Tableros de madera (50x50x1 cm)", 3000, 3);
    createItem(7, "Tubos de PVC (m)", 1000, 2);
    createItem(8, "Aislante termico (20x20x2 cm)", 1000, 5);
    createItem(9, "Tornillos x10 (5 cm)", 20000, 1);
    createItem(10, "Piedras (20x20x20 cm)", 10000, 1);
    createItem(11, "Ventanas (200x100x10 cm)", 500, 30);
    createItem(12, "Puertas (100x200x7 cm)", 400, 50);
    createItem(13, "Placa de hierro (50x50x1 cm)", 800, 10);
    createItem(14, "Madera contrachapada (40x40x1 cm)", 2000, 6);
    createItem(15, "Tuberias de cobre (m)", 300, 6);
    createItem(16, "Tejas (22x14x1)", 10000, 1);
    createItem(17, "Pegamento industrial (l)", 500, 10);
    createItem(18, "Set de herramientas", 100, 50);
    createItem(19, "Tela asfaltica (50x50x1 cm)", 500, 12);
    createItem(20, "Grava (kg)", 2000, 1);
    }


    function createOrder(uint256 _id_stock, uint256 _num)
        public
    {
        orderCounter++;
        Orders[orderCounter] = Order(
            orderCounter,
            msg.sender,
            _id_stock,
            _num,
            "New",
            block.timestamp,
            false
        );
        emit OrderCreated(
            orderCounter,
            msg.sender,
            _id_stock,
            _num,
            "New",
            block.timestamp,
            false
        );
    }

    function toggleDone(uint256 _id) public {
        Order memory _order = Orders[_id];
        _order.done = !_order.done;
        Orders[_id] = _order;
        emit OrderToggledDone(_id, _order.done);
    }

    function createItem(uint256 _id_stock, string memory _name, uint256 _stock, uint256 price) public {
        Items[_id_stock] = Item(
            _id_stock,
            _name,
            _stock,
            price
        );
    }
}


