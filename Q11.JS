const orderLiteral = {
    orderId: "ORD-2025-00456",
    customerAddress: {
        id: "CUST:1001",
        name: "Joe Doe",
        email: "joe.doe@gmail.com",
        street: "45 Independence Drive",
        city: "Liongwe",
        country: "Malawi",
        postalCode: "265"
    },
    items: [
        {
            productId: "P-001",
            name: "Wireless Mouse",
            quantity: 2,
            price: 7500
        },
        {
            productId: "P-002",
            name: "Mechanical Keyboard",
            quantity: 1,
            price: 25500
        }
    ],
    payment: {
        method: "Mobile Money",
        phone: "0899123456",
        transactionId: "TXN-900123",
        success: true
    },
    delivery: {
        method: "Courier",
        status: "in Transit",
        estimatedDelivery: "2025-08-10"
    },
    discountCodes: ["NEWUSER10", "FREESHIP"],
    orderTotal: 40500,
    createdAt: "2025-08-04T14:25:00Z",
    updatedAt: "2025-08-05T09:00:00Z",
    get orderTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    createdAt: "2025-08-04T14:25:00Z",
    updatedAt: new Date().toISOString() // Updated timestamp
};

console.log("Updated Order Total:", orderLiteral.orderTotal); // 52500
;
class Order {
    constructor(
        orderId,
        customerAddress,
        items,
        payment,
        delivery,
        discountCodes,
        orderTotal,
        createdAt,
        updatedAt
    ) {
        this.orderId = orderId;
        this.customerAddress = customerAddress;
        this.items = items;
        this.payment = payment;
        this.delivery = delivery;
        this.discountCodes = discountCodes;
        this.orderTotal = orderTotal;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}

// Create instance
const orderClass = new Order(
    "ORD-2025-00456",
    {
        id: "CUST:1001",
        name: "Joe Doe",
        email: "joe.doe@gmail.com",
        street: "45 Independence Drive",
        city: "Liongwe",
        country: "Malawi",
        postalCode: "265"
    },
    [
        {
            productId: "P-001",
            name: "Wireless Mouse",
            quantity: 2,
            price: 7500
        },
        {
            productId: "P-002",
            name: "Mechanical Keyboard",
            quantity: 1,
            price: 25500
        }
    ],
    {
        method: "Mobile Money",
        phone: "0899123456",
        transactionId: "TXN-900123",
        success: true
    },
    {
        method: "Courier",
        status: "in Transit",
        estimatedDelivery: "2025-08-10"
    },
    ["NEWUSER10", "FREESHIP"],
    40500,
    "2025-08-04T14:25:00Z",
    "2025-08-05T09:00:00Z"
);
function OrderFunction(
    orderId,
    customerAddress,
    items,
    payment,
    delivery,
    discountCodes,
    orderTotal,
    createdAt,
    updatedAt
) {
    this.orderId = orderId;
    this.customerAddress = customerAddress;
    this.items = items;
    this.payment = payment;
    this.delivery = delivery;
    this.discountCodes = discountCodes;
    this.orderTotal = orderTotal;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
}

// Create instance
const orderFunction = new OrderFunction(
    "ORD-2025-00456",
    {
        id: "CUST:1001",
        name: "Joe Doe",
        email: "joe.doe@gmail.com",
        street: "45 Independence Drive",
        city: "Liongwe",
        country: "Malawi",
        postalCode: "265"
    },
    [
        {
            productId: "P-001",
            name: "Wireless Mouse",
            quantity: 2,
            price: 7500
        },
        {
            productId: "P-002",
            name: "Mechanical Keyboard",
            quantity: 1,
            price: 25500
        }
    ],
    {
        method: "Mobile Money",
        phone: "0899123456",
        transactionId: "TXN-900123",
        success: true
    },
    {
        method: "Courier",
        status: "in Transit",
        estimatedDelivery: "2025-08-10"
    },
    ["NEWUSER10", "FREESHIP"],
    40500,
    "2025-08-04T14:25:00Z",
    "2025-08-05T09:00:00Z"
);
