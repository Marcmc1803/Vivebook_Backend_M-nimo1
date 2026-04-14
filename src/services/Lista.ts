import mongoose from 'mongoose';
import Lista, { IListaModel, ILista } from '../models/Lista';

export async function createLista(data: Partial<ILista>): Promise<ILista | null> {
    const lista = new Lista({
        _id: new mongoose.Types.ObjectId(),
        ...data
    });
    return await lista.save();
}

export async function getLista(id: string): Promise<ILista | null> {
    return await Lista.findById(id).populate('elementos usuario');
}

export async function getAllListas(page: number = 1, limit: number = 10, search: string = ''): Promise<{ docs: ILista[], total: number, pages: number, page: number }> {
    const query: any = {};
    
    if (search) {
        query.$or = [
            { titulo: { $regex: search, $options: 'i' } },
            { etiquetas: { $regex: search, $options: 'i' } }
        ];
    }

    const total = await Lista.countDocuments(query);
    const pages = Math.ceil(total / limit);
    const skip = (page - 1) * limit;

    const docs = await Lista.find(query)
        .populate('elementos usuario')
        .skip(skip)
        .limit(limit);

    return { docs, total, pages, page };
}

export async function updateLista(id: string, data: Partial<ILista>): Promise<ILista | null> {
    return await Lista.findByIdAndUpdate(id, data, { new: true }).populate('elementos usuario');
}

export async function deleteLista(id: string): Promise<ILista | null> {
    return await Lista.findByIdAndDelete(id);
}

export default { createLista, getLista, getAllListas, updateLista, deleteLista };
