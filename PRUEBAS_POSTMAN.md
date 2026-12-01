
# PRUEBAS EN POSTMAN
## Práctica 6 - API REST de productos

Servidor:
http://localhost:3000

---

## PRUEBA 1 - Registrar un producto

Método: POST

URL:
http://localhost:3000/productos

Body (JSON):

{
  "nombre": "Audifonos Bluetooth",
  "descripcion": "Audifonos inalambricos con microfono",
  "precio": 2200
}

Resultado esperado: 201 Created

---

## PRUEBA 2 - Registrar producto sin precio

Método: POST

URL:
http://localhost:3000/productos

Body (JSON):

{
  "nombre": "Teclado Gamer",
  "descripcion": "Teclado mecanico RGB"
}

Resultado esperado: 400 Bad Request

---

## PRUEBA 3 - Actualizar producto existente

Método: PUT

URL:
http://localhost:3000/productos/2

Body (JSON):

{
  "nombre": "Mouse Gamer RGB",
  "descripcion": "Mouse inalambrico gamer con luces RGB",
  "precio": 1800
}

Resultado esperado: 200 OK

---

## PRUEBA 4 - Actualizar producto inexistente

Método: PUT

URL:
http://localhost:3000/productos/99

Resultado esperado: 404 Not Found

---

## PRUEBA 5 - Eliminar producto existente

Método: DELETE

URL:
http://localhost:3000/productos/3

Resultado esperado: 200 OK

---

## PRUEBA 6 - Eliminar producto inexistente

Método: DELETE

URL:
http://localhost:3000/productos/99

Resultado esperado: 404 Not Found

---

## PRUEBA 7 - Consultar todos los productos

Método: GET

URL:
http://localhost:3000/productos

Resultado esperado: 200 OK

---

## IMPORTANTE

Antes de realizar las pruebas, iniciar el servidor con:

npm start

No cerrar la terminal mientras se realizan las pruebas.
