import { type Request, type Response } from "express";
import prisma from "../data_base/prisma.js";
import multer from "multer";

export const obtenerPeliculas = async (req: Request, res: Response) => {

    try {

        const peliculas = await prisma.peliculas.findMany({
            select: {
                id: true,
                titulo: true,
                director: true,
                mime_type: true
            }
        });

        res.json(peliculas);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Error al obtener peliculas"
        });
    }
};


export const obtenerFotoPelicula = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {

        const pelicula = await prisma.peliculas.findUnique({
            where: {
                id: Number(id)
            }
        });


        if (!pelicula) {

            res.status(404).json({
                error: "Pelicula no encontrada"
            });

            return;
        }


        if (!pelicula.mime_type) {

            res.status(404).json({
                error: "No existe tipo de imagen"
            });

            return;
        }


        res.setHeader(
            "Content-Type",
            pelicula.mime_type
        );


        res.send(pelicula.foto);


    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Error al obtener imagen"
        });
    }
};



export const registrarPelicula = async (req: Request, res: Response) => {


    const { titulo, director } = req.body;

    const archivo = req.file;



    if (!archivo) {

        res.status(400).json({
            error: "Debe seleccionar una imagen"
        });

        return;
    }



    try {


        const nuevaPelicula = await prisma.peliculas.create({

            data: {

                titulo,
                director,

                foto: Uint8Array.from(
                    archivo.buffer
                ),

                mime_type: archivo.mimetype
            }

        });


        res.status(201).json({
            mensaje: "Película creada correctamente",
            pelicula: {
                id: nuevaPelicula.id,
                titulo: nuevaPelicula.titulo,
                director: nuevaPelicula.director,
                mime_type: nuevaPelicula.mime_type
            }
        });



    } catch (error) {


        console.error(error);


        res.status(500).json({
            error: "Error al registrar pelicula"
        });

    }

};


export const editarPelicula = async (req: Request, res: Response) => {


    const { id } = req.params;

    const { titulo, director } = req.body;

    const archivo = req.file;



    try {


        const peliculaActual = await prisma.peliculas.findUnique({

            where: {
                id: Number(id)
            }

        });



        if (!peliculaActual) {

            res.status(404).json({
                error: "Pelicula no encontrada"
            });

            return;
        }



        const peliculaActualizada =
            await prisma.peliculas.update({

                where: {
                    id: Number(id)
                },


                data: {


                    titulo,

                    director,


                    foto: archivo
                        ? Uint8Array.from(archivo.buffer)
                        : peliculaActual.foto,


                    mime_type: archivo
                        ? archivo.mimetype
                        : peliculaActual.mime_type

                }

            });



        res.json({

            mensaje: "Pelicula actualizada correctamente",

            pelicula: {
                id: peliculaActualizada.id,
                titulo: peliculaActualizada.titulo,
                director: peliculaActualizada.director,
                mime_type: peliculaActualizada.mime_type
            }

        });


    } catch (error) {


        console.error(error);


        res.status(500).json({
            error: "Error al editar pelicula"
        });

    }

};


export const eliminarPelicula = async (req: Request, res: Response) => {


    const { id } = req.params;



    try {


        const pelicula = await prisma.peliculas.findUnique({

            where: {
                id: Number(id)
            }

        });



        if (!pelicula) {

            res.status(404).json({
                error: "Pelicula no encontrada"
            });

            return;

        }



        await prisma.peliculas.delete({

            where: {
                id: Number(id)
            }

        });



        res.status(200).json({

            mensaje: "Pelicula eliminada correctamente"

        });



    } catch (error) {


        console.error(error);


        res.status(500).json({

            error: "Error al eliminar pelicula"

        });

    }

};