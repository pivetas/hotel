const {Router} = require('express');
const routes=Router();

const{
    criarReserva,
    listReservas,
    relatorioReservas,
    atualizarStatusReserva,
    check_in,
    check_out,
    consumo,
    cancelarReserva
}=require('./controller/reservas');


routes.get('/', (request, response) => {
    response.status(200).send({'hotel de pé': 'Bem-vindo ao nosso hotel!'});
});

routes.post('/reservas', criarReserva);
routes.get('/reservas', listReservas);
routes.get('/reservas/relatorio', relatorioReservas);
routes.put('/reservas/:id', atualizarStatusReserva);
routes.post('/reservas/:id/check-in', check_in);
routes.post('/reservas/:id/check-out', check_out);
routes.post('/reservas/:id/consumo', consumo);
routes.delete('/reservas/:id', cancelarReserva);


module.exports= routes;