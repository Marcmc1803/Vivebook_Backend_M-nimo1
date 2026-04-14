import express from 'express';
import controller from '../controllers/Lista';
import { Schemas, ValidateJoi } from '../middleware/Joi';

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Listas
 *     description: Endpoints CRUD de listas (Colecciones personalizadas)
 * components:
 *   schemas:
 *     Lista:
 *       type: object
 *       required:
 *         - titulo
 *         - usuario
 *       properties:
 *         _id:
 *           type: string
 *           description: ObjectId de MongoDB
 *         titulo:
 *           type: string
 *           description: Nombre de la lista
 *           example: "Mis libros de ciencia ficción"
 *         elementos:
 *           type: array
 *           description: IDs de los libros en la lista
 *           items:
 *             type: string
 *             example: "65f1c2a1b2c3d4e5f6789012"
 *         etiquetas:
 *           type: array
 *           description: Etiquetas para filtrar la lista
 *           items:
 *             type: string
 *             example: "Ciencia Ficción"
 *         usuario:
 *           type: string
 *           description: ID del usuario dueño de la lista
 *           example: "65f1c2a1b2c3d4e5f6789013"
 *     ListaPaginated:
 *       type: object
 *       properties:
 *         docs:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Lista'
 *         total:
 *           type: number
 *           example: 45
 *         pages:
 *           type: number
 *           example: 5
 *         page:
 *           type: number
 *           example: 1
 */

/**
 * @openapi
 * /listas:
 *   post:
 *     summary: Crear una lista
 *     tags: [Listas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Lista'
 *     responses:
 *       201:
 *         description: Lista creada correctamente
 *       422:
 *         description: Error de validación
 */
router.post('/', ValidateJoi(Schemas.lista.create), controller.createLista);

/**
 * @openapi
 * /listas:
 *   get:
 *     summary: Listado paginado de listas con buscador
 *     tags: [Listas]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Busca por título o etiqueta
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ListaPaginated'
 */
router.get('/', controller.getAllListas);

/**
 * @openapi
 * /listas/{listaId}:
 *   get:
 *     summary: Obtener una lista por ID
 *     tags: [Listas]
 *     parameters:
 *       - in: path
 *         name: listaId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: OK
 *       404:
 *         description: No encontrada
 */
router.get('/:listaId', controller.getLista);

/**
 * @openapi
 * /listas/{listaId}:
 *   put:
 *     summary: Actualizar una lista
 *     tags: [Listas]
 *     parameters:
 *       - in: path
 *         name: listaId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Lista'
 *     responses:
 *       200:
 *         description: Actualizada
 *       404:
 *         description: No encontrada
 */
router.put('/:listaId', ValidateJoi(Schemas.lista.update), controller.updateLista);

/**
 * @openapi
 * /listas/{listaId}:
 *   delete:
 *     summary: Eliminar una lista
 *     tags: [Listas]
 *     parameters:
 *       - in: path
 *         name: listaId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: Eliminada
 *       404:
 *         description: No encontrada
 */
router.delete('/:listaId', controller.deleteLista);

export default router;
