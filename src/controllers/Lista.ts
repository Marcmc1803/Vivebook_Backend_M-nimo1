import { NextFunction, Request, Response } from 'express';
import ListaService from '../services/Lista';
import Logging from '../library/Logging';

const createLista = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const savedLista = await ListaService.createLista(req.body);
        return res.status(201).json(savedLista);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const getLista = async (req: Request, res: Response, next: NextFunction) => {
    const listaId = req.params.listaId;
    try {
        const lista = await ListaService.getLista(listaId);
        return lista ? res.status(200).json(lista) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const getAllListas = async (req: Request, res: Response, next: NextFunction) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.q as string || '';

    try {
        const result = await ListaService.getAllListas(page, limit, search);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const updateLista = async (req: Request, res: Response, next: NextFunction) => {
    const listaId = req.params.listaId;
    try {
        const updatedLista = await ListaService.updateLista(listaId, req.body);
        return updatedLista ? res.status(200).json(updatedLista) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const deleteLista = async (req: Request, res: Response, next: NextFunction) => {
    const listaId = req.params.listaId;
    try {
        const deletedLista = await ListaService.deleteLista(listaId);
        return deletedLista ? res.status(201).json({ message: 'deleted' }) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

export default { createLista, getLista, getAllListas, updateLista, deleteLista };
