const express = require('express');
const app = express();
const port = 4000;

app.use(express.json());

let orders = [
    { id: 1, customer: 'გიორგი', item: 'ხაჭაპური', price: 15, status: 'Completed' },
    { id: 2, customer: 'ნინო', item: 'პიცა მარგარიტა', price: 25, status: 'Preparing' },
    { id: 3, customer: 'დათო', item: 'ცეზარი', price: 18, status: 'Pending' }
];

const validStatuses = ['Pending', 'Preparing', 'Completed'];


app.get('/api/orders', (req, res) => {
    res.status(200).json(orders);
});


app.get('/api/orders/:id', (req, res) => {
    const order = orders.find(order1 => order1.id === Number(req.params.id));

    if (!order) {
        return res.status(404).json({ error: 'შეკვეთა ვერ მოიძებნა' });
    }

    res.json(order);
});


app.get('/api/orders/status/:statusName', (req, res) => {
    const status = req.params.statusName;

    const filtered = orders.filter(order1 => order1.status === status);

    res.status(200).json(filtered);
});


app.get('/api/revenue', (req, res) => {
    const total = orders
        .filter(order1 => order1.status === 'Completed')
        .reduce((sum, order1) => sum + order1.price, 0);

    res.status(200).json({ totalRevenue: total });
});


app.post('/api/orders', (req, res) => {
    const { customer, item, price } = req.body;

    if (!customer || !item || !price) {
        return res.status(400).json({ error: 'ყველა ველი სავალდებულოა' });
    }

    const newOrder = {
        id: orders.length ? orders[orders.length - 1].id + 1 : 1,
        customer,
        item,
        price,
        status: 'Pending'
    };

    orders.push(newOrder);

    res.status(201).json(newOrder);
});


app.put('/api/orders/:id', (req, res) => {
    const order = orders.find(o => o.id === parseInt(req.params.id));

    if (!order) {
        return res.status(404).json({ error: 'შეკვეთა ვერ მოიძებნა' });
    }

    const { customer, item, price, status } = req.body;

    if (customer !== undefined) order.customer = customer;
    if (item !== undefined) order.item = item;
    if (price !== undefined) order.price = price;
    if (status !== undefined && validStatuses.includes(status)) {
        order.status = status;
    }

    res.json(order);
});


app.patch('/api/orders/:id/status', (req, res) => {
    const order = orders.find(o => o.id === parseInt(req.params.id));

    if (!order) {
        return res.status(404).json({ error: 'შეკვეთა ვერ მოიძებნა' });
    }

    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ error: 'სტატუსის ველი სავალდებულოა' });
    }

    if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: 'არასწორი სტატუსი' });
    }

    order.status = status;

    res.json(order);
});


app.delete('/api/orders/:id', (req, res) => {
    const index = orders.findIndex(o => o.id === parseInt(req.params.id));

    if (index === -1) {
        return res.status(404).json({ error: 'შეკვეთა ვერ მოიძებნა' });
    }

    orders.splice(index, 1);

    res.status(200).json({ message: 'შეკვეთა წარმატებით წაიშალა' });
});


app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});