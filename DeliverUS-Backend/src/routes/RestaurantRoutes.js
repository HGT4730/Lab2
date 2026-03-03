import RestaurantController from '../controllers/RestaurantController.js'

const loadFileRoutes = function (app) {
  // Rutas que NO necesitan ID (Operaciones sobre la colección)
  app.route('/restaurants')
    .get(RestaurantController.index) // FR1: Listado de todos los restaurantes
    .post(RestaurantController.create) // FR1 Owner: Crear un nuevo restaurante

  // Rutas que SÍ necesitan ID (Operaciones sobre un restaurante específico)
  app.route('/restaurants/:restaurantId')
    .get(RestaurantController.show) // FR2: Detalles del restaurante y su menú
    .put(RestaurantController.update) // FR1 Owner: Actualizar restaurante
    .delete(RestaurantController.destroy) // FR1 Owner: Eliminar restaurante
}

export default loadFileRoutes
