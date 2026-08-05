import mongoose from 'mongoose'

// Schema: define a estrutura dos documentos que serão salvos na coleção do MongoDB
// É como um "molde" que determina quais campos existem e seus tipos/validações
const taskSchema = new mongoose.Schema({
    // required: true faz o MongoDB rejeitar a criação do documento se o campo estiver vazio
    title: { type: String, required: true },
    text: { type: String, required: true },
    // ref: 'Users' indica que esse campo aponta para um documento da coleção Users
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },
}, {
    // timestamps: true adiciona automaticamente os campos createdAt e updatedAt em cada documento
    timestamps: true
})

// mongoose.model() cria a coleção 'tasks' no MongoDB (nome em minúsculo e plural automaticamente)
// e disponibiliza os métodos como .create(), .find(), .findByIdAndUpdate(), etc.
export default mongoose.model('Tasks', taskSchema)
