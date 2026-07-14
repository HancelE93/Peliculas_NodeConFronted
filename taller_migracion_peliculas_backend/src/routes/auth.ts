import { Router } from "express";
import multer from "multer";
import { login } from "../controller/auth.controller.js";
import { obtenerPeliculas,
    obtenerFotoPelicula,
    registrarPelicula,
    editarPelicula,
    eliminarPelicula} from "../controller/peliculas.controller.js";

import { validarAuth } from "../middleware/auth.middleware.js";


const router = Router();


const upload = multer({
    storage: multer.memoryStorage()
});

// =======================
// LOGIN
// =======================

router.post(
    "/login",
    login
);


/**
 * @swagger
 * /auth/peliculas:
 *   get:
 *     summary: Obtener todas las películas
 *     tags:
 *       - Películas
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de películas obtenida correctamente
 *       401:
 *         description: Token no válido o no enviado
 */

// Listar películas
router.get(
    "/peliculas",
    validarAuth,
    obtenerPeliculas
);

/**
 * @swagger
 * /auth/peliculas/{id}/foto:
 *   get:
 *     summary: Obtener la imagen de una película por ID
 *     tags:
 *       - Películas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la película
 *     responses:
 *       200:
 *         description: Imagen de la película obtenida correctamente
 *         content:
 *           image/jpeg:
 *             schema:
 *               type: string
 *               format: binary
 *       404:
 *         description: Película no encontrada
 *       401:
 *         description: Token no válido o no enviado
 */

// Obtener imagen
router.get(
    "/peliculas/:id/foto",
    validarAuth,
    obtenerFotoPelicula
);

/**
 * @swagger
 * /auth/peliculas/registrar:
 *   post:
 *     summary: Registrar una nueva película
 *     tags:
 *       - Películas
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *                 example: Avengers Endgame
 *               director:
 *                 type: string
 *                 example: Anthony Russo
 *               anio:
 *                 type: integer
 *                 example: 2019
 *               genero:
 *                 type: string
 *                 example: Acción
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Película registrada correctamente
 *       400:
 *         description: Datos incorrectos
 *       401:
 *         description: Token no válido
 */

// Registrar película
router.post(
    "/peliculas/registrar",
    validarAuth,
    upload.single("file"),
    registrarPelicula
);

/**
 * @swagger
 * /auth/peliculas/{id}:
 *   put:
 *     summary: Editar una película existente
 *     tags:
 *       - Películas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la película
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               director:
 *                 type: string
 *               anio:
 *                 type: integer
 *               genero:
 *                 type: string
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Película actualizada correctamente
 *       404:
 *         description: Película no encontrada
 *       401:
 *         description: Token no válido
 */

// Editar película
router.put(
    "/peliculas/:id",
    validarAuth,
    upload.single("file"),
    editarPelicula
);


/**
 * @swagger
 * /auth/peliculas/{id}:
 *   delete:
 *     summary: Eliminar una película
 *     tags:
 *       - Películas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la película
 *     responses:
 *       200:
 *         description: Película eliminada correctamente
 *       404:
 *         description: Película no encontrada
 *       401:
 *         description: Token no válido
 */

// Eliminar película
router.delete(
    "/peliculas/:id",
    validarAuth,
    eliminarPelicula
);


export default router;