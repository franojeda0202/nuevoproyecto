/**
 * Primera letra en mayúscula, para mostrar nombres de ejercicios: el catálogo
 * los guarda en minúscula ("pecho plano en máquina"). Solo para mostrar; las
 * búsquedas y comparaciones siguen usando el nombre tal cual.
 */
export function capitalizar(texto: string): string {
  return texto.charAt(0).toLocaleUpperCase('es') + texto.slice(1)
}
