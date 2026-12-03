let reservas = [];
const status_validos= ["confirmada", "hospedado", "finalizada","cancelado"];
const quartos_validos= ["simples", "luxo", "suite"];



function criarReserva(req, res){
        const data = req.body;

        if(!data.hospede || !data.documento || !data.tipoQuarto || !data.numeroQuarto || !data.valorDiaria || !data.dias || data.dias <= 0){
            return res.status(400).json({error: "Todos os campos são obrigatórios."});
        }
if(!quartos_validos.includes(data.tipoQuarto)){
    return res.status(400).json({error: "Tipo de quarto inválido. Tipos válidos: simples, luxo, suite."});
}




    const newreserva = {
id: reservas.length ? reservas[reservas.length - 1].id + 1 : 1,
hospede: data.hospede,
documento: data.documento,
tipoQuarto: data.tipoQuarto,
numeroQuarto: data.numeroQuarto,
dias: data.dias,
valorDiaria: data.valorDiaria,
valorTotal: data.valorDiaria * data.dias,
status: 'confirmada',

}



reservas.push(newreserva);

return res.status(201).json(newreserva);
}

function listReservas(req, res){
 const {status, id} = req.query;
let result = reservas;
if (status) {
    result = reservas.filter(reserva => reserva.status === status);

}
 if (id) {
 result = reservas.filter(reserva => reserva.id === parseInt(id, 10));

if(result.length === 0){
    return res.status(404).json({error: "Reserva não encontrada."})
}

    }
   


    return res.status(200).json(result);
}
 
function relatorioReservas(req, res){

    
    const relatorio ={
totalreservas: reservas.length,
    hospedeAticvos: reservas.filter(reserva => reserva.status === "hospedado").length,
     faturamento: reservas.filter(reserva => reserva.status !== "cancelado").reduce((total, reserva)=> total + reserva.valorTotal, 0),

    }
    return res.status(200).json(relatorio);
}

function atualizarStatusReserva(req, res){
  const id = parseInt(req.params.id, 10);
const data = req.body;

const index = reservas.findIndex(reserva =>reserva.id === id);
//pega o id que vc botou no req params e sai procurando ele no array reservas dai o parametro vira o id que vc colocou e dps vira o index
//passo a passo
// entra no array reservas
// cria o parametro reserva que vai ser o elemento buscado no array reservas
// compara o id do elemento com o id que vc colocou no req params
// se for igual ele retorna o index do elemento encontrado
// se não for igual ele continua procurando ate achar ou acabar o array

if(index === -1){
    return res.status(404).json({error: "Reserva não encontrada."});
}
        if(!data.hospede || !data.documento || !data.tipoQuarto || !data.numeroQuarto || !data.valorDiaria || !data.dias || data.dias <= 0){
            return res.status(400).json({error: "Todos os campos são obrigatórios."});
        }
if(!quartos_validos.includes(data.tipoQuarto)){

    return res.status(400).json({error: "Tipo de quarto inválido. Tipos válidos: simples, luxo, suite."});
}
    if(!status_validos.includes(data.status)){
    return  res.status(400).json({error: "Status inválido. Status válidos: confirmada, hospedado, finalizada, cancelado."});
    }

    const reservaAtt={
      id: reservas[index].id,
        hospede: data.hospede,
documento: data.documento,
tipoQuarto: data.tipoQuarto,
numeroQuarto: data.numeroQuarto,
dias: data.dias,
valorDiaria: data.valorDiaria,
valorTotal: data.valorDiaria * data.dias,
status: data.status,
    }

    reservas[index] = reservaAtt;
return res.status(200).json(reservaAtt);



}

function check_in(req ,res){
    const id = parseInt(req.params.id, 10);

    const reserva = reservas.find(reserva => reserva.id === id);
    if(!reserva
    ){
        return res.status(400).json({error: "ID inválido."});
    }
    if(reserva.status !== "confirmada"){
        return res.status(400).json({error: "Reserva não encontrada ou não está confirmada."});
    }
reserva.status = "hospedado";

    return res.status(200).json({message: "Check-in realizado com sucesso."});
}

function check_out(req, res){
    const id = parseInt(req.params.id, 10);

    const reserva = reservas.find(r => r.id === id);
    if(!reserva){
        return res.status(400).json({error: "ID inválido."});
    }
    if (reserva.status !== "hospedado"){
        return res.status(400).json({error: "Reserva não está hospedada."});


    }
reserva.status = "finalizada";
    return res.status(200).json({message: "Check-out realizado com sucesso."});
}

function consumo(req, res){
const id = parseInt(req.params.id, 10);
const reserva = reservas.find(r => r.id === id);
  const {consumo} = req.body;
if(!reserva){
    return res.status(400).json({error: "ID inválido."});
}
    if(reserva.status !== "hospedado"){
        return res.status(400).json({error: "Reserva não está hospedada."});
    }
  
    reserva.valorTotal += consumo;
    return res.status(200).json({message: "Consumo adicionado com sucesso.", valorTotal: reserva.valorTotal});




}



function cancelarReserva(req, res){
    const id = parseInt(req.params.id,10);
    const reserva= reservas.find(r => r.id === id);
    if(!reserva){
        return res.status(400).json({error: "ID inválido."});
    }
    if(reserva.status === "hospedado" ){
        return res.status(400).json({error: "Reserva não pode ser cancelada, pois está hospedada."});
    }

reservas.splice(reservas.indexOf(reserva), 1);

    return res.status(200).json({message: "Reserva cancelada com sucesso."});
}



module.exports = {criarReserva, listReservas, relatorioReservas, atualizarStatusReserva, check_in, check_out, consumo, cancelarReserva};