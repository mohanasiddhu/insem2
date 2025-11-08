class TicketController {
    constructor(ticketService) {
        this.ticketService = ticketService;
    }

    async createTicket(req, res) {
        try {
            const ticketData = req.body;
            const newTicket = await this.ticketService.bookTicket(ticketData);
            res.status(201).json(newTicket);
        } catch (error) {
            res.status(500).json({ message: 'Error creating ticket', error });
        }
    }

    async getTickets(req, res) {
        try {
            const tickets = await this.ticketService.fetchTickets();
            res.status(200).json(tickets);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching tickets', error });
        }
    }

    async deleteTicket(req, res) {
        try {
            const ticketId = req.params.id;
            await this.ticketService.deleteTicket(ticketId);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting ticket', error });
        }
    }
}

export default TicketController;