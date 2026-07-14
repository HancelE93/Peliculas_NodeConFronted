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



// Listar películas
router.get(
    "/peliculas",
    validarAuth,
    obtenerPeliculas
);


// Obtener imagen
router.get(
    "/peliculas/:id/foto",
    validarAuth,
    obtenerFotoPelicula
);


// Registrar película
router.post(
    "/peliculas/registrar",
    validarAuth,
    upload.single("file"),
    registrarPelicula
);


// Editar película
router.put(
    "/peliculas/:id",
    validarAuth,
    upload.single("file"),
    editarPelicula
);


// Eliminar película
router.delete(
    "/peliculas/:id",
    validarAuth,
    eliminarPelicula
);


export default router;