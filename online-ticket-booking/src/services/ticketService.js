class TicketService {
    constructor(ticketModel) {
        this.ticketModel = ticketModel;
    }

    async fetchTickets() {
        try {
            const tickets = await this.ticketModel.find();
            return tickets;
        } catch (error) {
            throw new Error('Error fetching tickets: ' + error.message);
        }
    }

    async bookTicket(ticketData) {
        try {
            const newTicket = new this.ticketModel(ticketData);
            await newTicket.save();
            return newTicket;
        } catch (error) {
            throw new Error('Error booking ticket: ' + error.message);
        }
    }
}

export default TicketService;