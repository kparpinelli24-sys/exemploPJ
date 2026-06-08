import db from '../../../config/database.js';

const listar = async () => {

    const result = await db.query(`
        select * from questoes_vestibulares
    `);

    return result.rows;

};

const buscarPorVestibular = async (vestibular) => {

    const result = await db.query(`
        select *
        from questoes_vestibulares
        where lower(vestibular) = lower($1)
    `, [vestibular]);

    return result.rows;

};

const buscarPorCategoria = async (categoria) => {

    const result = await db.query(`
        select *
        from questoes_vestibulares
        where lower(categoria) = lower($1)
    `, [categoria]);

    return result.rows;

};

const buscarPorPergunta = async (palavra) => {

    const result = await db.query(`
        select *
        from questoes_vestibulares
        where lower(pergunta)
        like lower($1)
    `, [`%${palavra}%`]);

    return result.rows;

};

const buscarTemas = async (tema) => {

    const result = await db.query(`
        select *
        from questoes_vestibulares
        where lower(nomet) = lower($1)
    `, [tema]);

    return result.rows;

};

const buscarFlashcards = async (tema) => {

    const result = await db.query(`
        select *
        from view_flashcards
        where lower(nomet) = lower($1)
    `, [tema]);

    return result.rows;

};

const buscarMaterialAuxiliar = async (categoria) => {

    const result = await db.query(`
        select *
        from view_material_auxiliar
        where lower(categoria) = lower($1)
    `, [categoria]);

    return result.rows;

};

export default {
    listar,
    buscarPorVestibular,
    buscarPorCategoria,
    buscarPorPergunta,
    buscarTemas,
    buscarFlashcards,
    buscarMaterialAuxiliar
};