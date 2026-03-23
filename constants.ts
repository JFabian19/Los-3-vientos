import { MenuData } from './types';

export const MENU_DATA: MenuData = {
  "informacion_negocio": {
    "nombre": "Selva Dorada",
    "tipo": "Restaurante - Parrilla & Fusión Amazónica",
    "direccion": "Av. Independencia (s/n), a una cuadra de la Plaza de Armas (frente al garaje del Hotel Inti Raymi), Urbanización Nuevo Corazón - Huepetuhe",
    "whatsapp": "51931058705",
    "facebook": "https://www.facebook.com/selvadoradaa/",
    "instagram": "https://www.instagram.com/selvadorada0/",
    "tiktok": "https://www.tiktok.com/@selvadoradaa"
  },
  "menu": [
    {
      "categoria": "Principales",
      "imagen": "/tacacho_con_cecina.png",
      "items": [
        { "nombre": "Tacacho con cecina", "precio": 30.00 },
        { "nombre": "Cecina con calabresa", "precio": 35.00 },
        { "nombre": "Cecina a lo pobre", "precio": 45.00 },
        { "nombre": "Jalea de doncella", "precio": 55.00 },
        { "nombre": "Chicharrón de pollo", "precio": 30.00 },
        { "nombre": "Chicharrón de paco", "precio": 30.00 },
        { "nombre": "Calabresa con tacacho", "precio": 25.00 },
        { "nombre": "Paco frito con calabresa", "precio": 35.00 },
        { "nombre": "Chicharrón de doncella", "precio": 35.00 },
        { "nombre": "Pollo con calabresa", "precio": 35.00 },
        { "nombre": "Jalea del mar", "precio": 50.00 },
        { "nombre": "Chicharrón de tilapia", "precio": 30.00 },
        { "nombre": "Chicharrón de pota", "precio": 30.00 },
        { "nombre": "Chicharrón mixto", "precio": 35.00 }
      ]
    },
    {
      "categoria": "Tríos Regionales",
      "imagen": "/trios_regionales.png",
      "items": [
        { "nombre": "Trío del Monte", "descripcion": "Pollo canga + calabresa + cecina", "precio": 55.00 },
        { "nombre": "Selva Viva", "descripcion": "Juane + cecina + calabresa", "precio": 50.00 },
        { "nombre": "Río de Sabores", "descripcion": "Juane + pollo + calabresa", "precio": 55.00 },
        { "nombre": "Selva Brava", "descripcion": "Chaufa cecina + ceviche + chicharrón de doncella", "precio": 60.00 },
        { "nombre": "Selva en el Mar", "descripcion": "Ceviche de tilapia + chicharrón de doncella", "precio": 55.00 },
        { "nombre": "Selva Dorada", "descripcion": "Chaufa regional + pollo canga", "precio": 55.00 }
      ]
    },
    {
      "categoria": "Parrillas",
      "imagen": "/pollo_canga.png",
      "items": [
        { "nombre": "Pollo canga", "precio": 30.00 },
        { "nombre": "Gallina canga", "precio": 40.00 },
        { "nombre": "Paco a la parrilla", "precio": 30.00 },
        { "nombre": "Bagre a la parrilla", "precio": 30.00 },
        { "nombre": "Boquichico", "precio": null },
        { "nombre": "Palometa", "precio": null },
        { "nombre": "Corvina", "precio": null }
      ]
    },
    {
      "categoria": "Chaufas",
      "imagen": "/chaufa_regional.png",
      "items": [
        { "nombre": "Chaufa de Pollo", "precio": 25.00 },
        { "nombre": "Chaufa de Cecina", "precio": 35.00 },
        { "nombre": "Chaufa de Calabresa", "precio": 25.00 },
        { "nombre": "Chaufa Regional", "precio": 35.00 },
        { "nombre": "Chaufa de Carne", "precio": 30.00 },
        { "nombre": "Chaufa de Chancho", "precio": 30.00 }
      ]
    },
    {
      "categoria": "Fritos",
      "imagen": "/paco_frito.png",
      "items": [
        { "nombre": "Paco frito", "precio": 30.00 },
        { "nombre": "Bagre frito", "precio": 30.00 },
        { "nombre": "Pollo frito", "precio": 30.00 },
        { "nombre": "Doncella frita", "precio": 35.00 },
        { "nombre": "Gallina frita", "precio": 40.00 }
      ]
    },
    {
      "categoria": "Patarashcas",
      "imagen": "/patarashca.png",
      "items": [
        { "nombre": "Patarashca de Paco", "precio": 30.00 },
        { "nombre": "Patarashca de Doncella", "precio": 35.00 },
        { "nombre": "Patarashca de Bagre", "precio": 30.00 }
      ]
    },
    {
      "categoria": "Juanes",
      "imagen": "/juane.png",
      "items": [
        { "nombre": "El Guerrero del Monte", "descripcion": "Juane + brochetas", "precio": 50.00 },
        { "nombre": "Tradición Ancestral", "descripcion": "Juane de gallina", "precio": 25.00 },
        { "nombre": "Charapa Real", "descripcion": "Juane de gallina + cecina", "precio": 40.00 },
        { "nombre": "Fuego del Bosque", "descripcion": "Juane de gallina + calabresa", "precio": 30.00 },
        { "nombre": "Raíces del Paraíso", "descripcion": "Juane + cecina + calabresa", "precio": null }
      ]
    },
    {
      "categoria": "Concentrados Amazónicos",
      "imagen": "/chilcano_doncella.png",
      "items": [
        { "nombre": "Chilcano de paco", "precio": 25.00 },
        { "nombre": "Chilcano de doncella", "precio": 30.00 },
        { "nombre": "Chilcano de bagre", "precio": 30.00 },
        { "nombre": "Sudado de paco", "precio": 30.00 },
        { "nombre": "Sudado de doncella", "precio": 35.00 },
        { "nombre": "Sudado de bagre", "precio": 30.00 },
        { "nombre": "Sudado del mar (filete)", "precio": 30.00 },
        { "nombre": "Buheten de doncella", "precio": 40.00 },
        { "nombre": "Chupe de camarón", "precio": 45.00 },
        { "nombre": "Inchicapi de gallina", "precio": 40.00 }
      ]
    },
    {
      "categoria": "Ceviches y Especialidades Marinas",
      "imagen": "/ceviche_mixto.png",
      "subcategorias": [
        {
          "nombre": "Clásicos y Entradas",
          "items": [
            { "nombre": "Ceviche del río Doncella", "precio": 35.00 },
            { "nombre": "Ceviche del mar clásico", "precio": 30.00 },
            { "nombre": "Ceviche especial a los tres aceites", "precio": 35.00 },
            { "nombre": "Ceviche en crema de rocoto", "precio": 35.00 },
            { "nombre": "Ceviche mixto", "precio": 40.00 },
            { "nombre": "Leche de tigre", "precio": 25.00 },
            { "nombre": "Leche de tigre especial", "precio": 30.00 },
            { "nombre": "Causa acevichada", "precio": 30.00 }
          ]
        },
        {
          "nombre": "Dúos y Tríos",
          "items": [
            { "nombre": "Dúo del Mar", "descripcion": "Chicharrón + ceviche", "precio": 35.00 },
            { "nombre": "Dúo Carretillero", "descripcion": "Chicharrón de pota + ceviche", "precio": null },
            { "nombre": "Dúo Chinito", "descripcion": "Chaufa de mariscos + ceviche", "precio": null },
            { "nombre": "Trío del Mar", "descripcion": "Ceviche + chicharrón + arroz con mariscos", "precio": 45.00 },
            { "nombre": "Trío Causita", "descripcion": "Chaufa de mariscos + causa + chicharrón pescado", "precio": 50.00 },
            { "nombre": "Trío Lechero", "descripcion": "Ceviche + chicharrón de pescado + leche de tigre", "precio": 45.00 }
          ]
        },
        {
          "nombre": "Rondas y Especiales",
          "items": [
            { "nombre": "Orgía Marina", "descripcion": "Ceviche mixto + arroz con marisco + chicharrón mixto", "precio": 60.00 },
            { "nombre": "Ronda Causita", "descripcion": "Ceviche + causa + chicharrón + arroz con mariscos + leche de tigre", "precio": 75.00 },
            { "nombre": "Ronda Clásica", "descripcion": "Chaufa de pescado + arroz con marisco + ceviche + chicharrón pota + leche de tigre", "precio": 75.00 }
          ]
        }
      ]
    },
    {
      "categoria": "Platos Criollos Clásicos",
      "imagen": "/lomo_saltado.png",
      "items": [
        { "nombre": "Lomo saltado", "precio": 35.00 },
        { "nombre": "Pechuga a la plancha", "precio": 30.00 },
        { "nombre": "Bistec a lo pobre", "precio": 40.00 },
        { "nombre": "Milanesa de pollo", "precio": 35.00 },
        { "nombre": "Saltado de pollo", "precio": 25.00 },
        { "nombre": "Causa limeña", "precio": 25.00 },
        { "nombre": "Lomo de cecina", "precio": 30.00 }
      ]
    },
    {
      "categoria": "Porciones",
      "items": [
        { "nombre": "Yuca", "precio": 5.00 },
        { "nombre": "Arroz", "precio": 5.00 },
        { "nombre": "Chaufa", "precio": 8.00 },
        { "nombre": "Calabresa", "precio": 8.00 },
        { "nombre": "Cecina", "precio": 15.00 },
        { "nombre": "Maduro frito", "precio": 5.00 },
        { "nombre": "Papa frita", "precio": 8.00 },
        { "nombre": "Huevo frito", "precio": 5.00 }
      ]
    },
    {
      "categoria": "Postres",
      "items": [
        { "nombre": "Tres leches", "precio": 8.00 },
        { "nombre": "Torta de chocolate", "precio": 8.00 },
        { "nombre": "Torta de vainilla", "precio": 7.00 },
        { "nombre": "Chifón de naranja", "precio": 7.00 },
        { "nombre": "Gelatina", "precio": 5.00 }
      ]
    },
    {
      "categoria": "Bebidas",
      "subcategorias": [
        {
          "nombre": "Refrescos de Fruta",
          "items": [
            { "nombre": "Vaso", "precio": 5.00 },
            { "nombre": "1 litro", "precio": 15.00 },
            { "nombre": "2 litros", "precio": 25.00 }
          ]
        },
        {
          "nombre": "Gasificadas",
          "items": [
            { "nombre": "Personal", "precio": 5.00 },
            { "nombre": "1 litro", "precio": 10.00 },
            { "nombre": "2 litros", "precio": 15.00 }
          ]
        },
        {
          "nombre": "Cervezas",
          "items": [
            { "nombre": "Pilsen", "precio": 12.00 },
            { "nombre": "Corona", "precio": 10.00 }
          ]
        }
      ]
    }
  ]
};