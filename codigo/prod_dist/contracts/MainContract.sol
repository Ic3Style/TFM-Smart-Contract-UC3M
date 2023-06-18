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

    event OrderToggledDone(uint256 id, bool done);

    mapping(uint256 => Order) public Orders;

    constructor() {
        createOrder(1, 1);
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
}


