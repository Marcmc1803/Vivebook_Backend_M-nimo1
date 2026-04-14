import mongoose, { Document, Schema } from 'mongoose';

export interface ILista {
    titulo: string;
    elementos: mongoose.Types.ObjectId[];
    etiquetas: string[];
}

export interface IListaModel extends ILista, Document {}

const ListaSchema: Schema = new Schema(
    {
        titulo: { type: String, required: true },
        elementos: [{ type: Schema.Types.ObjectId, ref: 'Libro', required: false }],
        etiquetas: [{ type: String, required: false }]
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export default mongoose.model<IListaModel>('Lista', ListaSchema);
