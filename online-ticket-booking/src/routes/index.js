function setRoutes(app) {
    const TicketController = require('../controllers/ticketController');
    const ticketController = new TicketController();

    app.post('/tickets', ticketController.createTicket.bind(ticketController));
    app.get('/tickets', ticketController.getTickets.bind(ticketController));
    app.delete('/tickets/:id', ticketController.deleteTicket.bind(ticketController));
}

module.exports = setRoutes;