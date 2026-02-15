import { MenuData } from './types';

export const MENU_DATA: MenuData = {
  "informacion_negocio": {
    "nombre": "Los Tres Vientos",
    "tipo": "Restaurante - Parrilla & Fusión Amazónica"
  },
  "menu": [
    {
      "categoria": "Platos Típicos de la Región",
      "nota": "Todos incluyen guarnición: Tacacho, yuca, arroz, ensalada y ají de cocona.",
      "items": [
        { "nombre": "Gallina a la parrilla (canga)", "precio": 35.00 },
        { "nombre": "Pollo a la parrilla (canga)", "precio": null },
        { "nombre": "Pollo frito", "precio": 30.00 },
        { "nombre": "Chicharrón de pollo", "precio": 30.00 },
        { "nombre": "Paco frito", "precio": 28.00 },
        { "nombre": "Chicharrón de paco", "precio": 30.00 },
        { "nombre": "Paco a la parrilla", "precio": 30.00 },
        { "nombre": "Bagre frito", "precio": 25.00 },
        { "nombre": "Patarasca de bagre", "precio": 28.00 },
        { "nombre": "Doncella frita", "precio": 35.00 },
        { "nombre": "Chicharrón de doncella", "precio": 40.00 },
        { "nombre": "Tacacho con cecina", "precio": 30.00 },
        { "nombre": "Calabresa con tacacho", "precio": 28.00 }
      ]
    },
    {
      "categoria": "Concentrados Amazónicos",
      "items": [
        { "nombre": "Sudado de paco", "precio": 30.00 },
        { "nombre": "Sudado de doncella", "precio": 35.00 },
        { "nombre": "Sudado de bagre", "precio": 28.00 },
        { "nombre": "Chilcano de paco", "precio": 25.00 },
        { "nombre": "Chilcano de bagre", "precio": 25.00 },
        { "nombre": "Chilcano de doncella", "precio": 30.00 }
      ]
    },
    {
      "categoria": "Fusión Amazónica",
      "items": [
        { "nombre": "Chaufa amazónico", "precio": 30.00 },
        { "nombre": "Chaufa selvático (cecina)", "precio": 25.00 },
        { "nombre": "Chaufa con calabresa", "precio": 25.00 },
        { "nombre": "Chaufa con pollo a la parrilla", "precio": 30.00 },
        { "nombre": "Aeropuerto amazónico", "precio": 35.00 },
        { "nombre": "Aeropuerto con pollo (canga)", "precio": 35.00 }
      ]
    },
    {
      "categoria": "Platos Criollos y Parrillas",
      "items": [
        { "nombre": "Lomo saltado (Lomo fino)", "precio": 35.00 },
        { "nombre": "Lomo saltado tradicional", "precio": 25.00 },
        { "nombre": "Saltado de pollo", "precio": 25.00 },
        { "nombre": "Tallarín saltado", "precio": 25.00 },
        { "nombre": "Bistec a lo pobre", "precio": 35.00 },
        { "nombre": "Pechuga a la plancha", "precio": 25.00 },
        { "nombre": "Chicharrón de pechuga", "precio": 25.00 },
        { "nombre": "Milanesa de pollo", "precio": 30.00 },
        { "nombre": "Churrasco a la parrilla", "precio": 30.00 },
        { "nombre": "Chaufa con pollo", "precio": 20.00 },
        { "nombre": "Chaufa con chancho", "precio": 20.00 },
        { "nombre": "Chaufa con carne", "precio": 20.00 },
        { "nombre": "Aeropuertos", "precio": 25.00 },
        { "nombre": "Bife", "precio": 35.00 },
        { "nombre": "Picaña", "precio": 35.00 },
        { "nombre": "Chuleta", "precio": 30.00 }
      ]
    },
    {
      "categoria": "Platos Marinos",
      "subcategorias": [
        {
          "nombre": "Entradas y Clásicos",
          "items": [
            { "nombre": "Leche de tigre", "precio": 25.00 },
            { "nombre": "Ceviche clásico", "precio": 25.00 },
            { "nombre": "Ceviche mixto", "precio": 35.00 }
          ]
        },
        {
          "nombre": "Dúos Marinos",
          "items": [
            { "nombre": "Dúo Marino", "descripcion": "Ceviche + Arroz con mariscos", "precio": 35.00 },
            { "nombre": "Dúo Crocante", "descripcion": "Chicharrón + Ceviche", "precio": 35.00 },
            { "nombre": "Dúo Clásico", "descripcion": "Chaufa de pescado + Ceviche", "precio": 35.00 },
            { "nombre": "Dúo Mixto", "descripcion": "Ceviche mixto + Chicharrón mixto", "precio": 45.00 }
          ]
        },
        {
          "nombre": "Tríos Marinos",
          "items": [
            { "nombre": "Trío Marino", "descripcion": "Ceviche + Chicharrón + Arroz con mariscos", "precio": 45.00 },
            { "nombre": "Trío Causita", "descripcion": "Ceviche + Causa + Chicharrón", "precio": 45.00 },
            { "nombre": "Trío Clásico", "descripcion": "Chaufa de pescado + Ceviche + Chicharrón", "precio": 45.00 }
          ]
        },
        {
          "nombre": "Rondas y Especiales",
          "items": [
            { "nombre": "Orgía Marina", "descripcion": "Ceviche mixto + Chicharrón mixto + Arroz con mariscos", "precio": 55.00 },
            { "nombre": "Ronda Clásica", "descripcion": "Chaufa pescado, Ceviche, Chicharrón, Pota, Leche de tigre", "precio": 60.00 },
            { "nombre": "Ronda Causita", "descripcion": "Ceviche, Causa, Chicharrón Pota, Chaufa de mariscos", "precio": 60.00 },
            { "nombre": "Ronda Marina 4 Sabores", "descripcion": "Arroz con mariscos, Ceviche, Chicharrón pescado, Chaufa de pescado", "precio": 65.00 },
            { "nombre": "Ronda Jalea", "descripcion": "Arroz con marisco, Jalea, Ceviche mixto, Causa", "precio": 75.00 }
          ]
        },
        {
          "nombre": "Platos a la Carta",
          "items": [
            { "nombre": "Arroz con marisco", "precio": null },
            { "nombre": "Chaufa de marisco", "precio": null },
            { "nombre": "Chicharrón de pescado", "precio": null },
            { "nombre": "Jalea mixta", "precio": null },
            { "nombre": "Chicharrón mixto", "precio": null },
            { "nombre": "Milanesa de pescado", "precio": null }
          ]
        }
      ]
    },
    {
      "categoria": "Porciones Extra",
      "items": [
        { "nombre": "Porción de calabresa", "precio": 8.00 },
        { "nombre": "Porción de cecina", "precio": 15.00 },
        { "nombre": "Porción de yuca", "precio": 5.00 },
        { "nombre": "Porción de tacacho", "precio": 8.00 },
        { "nombre": "Porción de arroz", "precio": 5.00 },
        { "nombre": "Porción de chaufa", "precio": 10.00 }
      ]
    }
  ]
};