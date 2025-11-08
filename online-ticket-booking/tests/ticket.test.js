const request = require('supertest');
const app = require('../src/app'); // Adjust the path as necessary

describe('Ticket API', () => {
  it('should create a new ticket', async () => {
    const response = await request(app)
      .post('/tickets') // Adjust the route as necessary
      .send({
        title: 'Concert',
        date: '2023-10-01',
        price: 50
      });
    
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.title).toBe('Concert');
  });

  it('should fetch all tickets', async () => {
    const response = await request(app)
      .get('/tickets'); // Adjust the route as necessary

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should delete a ticket', async () => {
    const ticketId = 1; // Replace with a valid ticket ID

    const response = await request(app)
      .delete(`/tickets/${ticketId}`); // Adjust the route as necessary

    expect(response.status).toBe(204);
  });
});