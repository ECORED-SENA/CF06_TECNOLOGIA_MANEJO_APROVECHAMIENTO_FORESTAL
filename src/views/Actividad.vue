<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Cuestionario de diagnóstico, conservación y seguimiento ambiental del suelo.',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> evaluar el grado de apropiación de los conceptos y procedimientos relacionados con el diagnóstico del suelo, la gestión de datos ambientales, las prácticas de conservación y el seguimiento de tratamientos en unidades productivas agroecológicas.',
      barajarPreguntas: false,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál es la finalidad principal del diagnóstico integral de una unidad productiva?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Documentar los equipos y herramientas para supervisar los inventarios.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Calcular todos sus ingresos y egresos para elaborar un balance global.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Caracterizar sus condiciones e interacciones para orientar decisiones.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Determinar los insumos y proveedores para programar todas las compras.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto:
            '¿Qué información corresponde específicamente al diagnóstico biofísico?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Los canales comerciales, los precios de venta y la rentabilidad local.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La disponibilidad de personal, las jornadas y los contratos laborales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Todos los costos de producción, las deudas y los recursos financieros.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La calidad del suelo, las fuentes de agua y la biodiversidad presente.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto:
            '¿Qué práctica favorece la resiliencia de un agroecosistema ante perturbaciones?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Concentrar toda la producción en una sola especie de gran rendimiento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Diversificar los cultivos y mantener una cobertura vegetal permanente.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Incrementar los insumos externos como respuesta a esas perturbaciones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Erradicar la vegetación acompañante de todas las parcelas productivas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto:
            'En una parcela aparecen pequeños surcos después de lluvias intensas. ¿Qué proceso se identifica?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La erosión hídrica por arrastre de partículas de la capa superficial.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'La compactación del suelo tras incremento de la densidad del terreno.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La sodificación del suelo por la acumulación de sodio intercambiable.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La salinización del suelo por excesiva acumulación de sales solubles.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿Qué consecuencia se asocia con la pérdida de materia orgánica del suelo?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Mayor actividad microbiana y disponibilidad continua de nutrientes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Mayor estabilidad estructural y amplia capacidad de almacenar agua.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Menor estabilidad estructural y menor capacidad de retener humedad.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Menor vulnerabilidad del suelo frente a lluvias y sequías extremas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto:
            '¿Cuál es la característica distintiva de la sodificación del suelo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La acumulación de restos orgánicos que incrementa la porosidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El aumento del sodio intercambiable que modifica su estructura.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'La disminución de las lluvias que reduce la humedad disponible.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El transporte de partículas superficiales por causa del viento en el área.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto: '¿Cómo se construye el índice de calidad del suelo (ICS/SQI)?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Se clasifican los insumos ya aplicados durante el último periodo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Se ordenan los costos de producción y así se calcula su promedio.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Se contrastan los rendimientos comerciales de distintos cultivos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Se integran indicadores seleccionados, normalizados y ponderados.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Qué procedimiento caracteriza la evaluación visual del suelo (VSA-FAO)?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Valorar características del suelo mediante una revisión de campo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Calcular la rentabilidad a partir de registros contables anuales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Medir la productividad anual únicamente a partir de las cosechas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Estimar la erosión del suelo con información de mercados locales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            '¿Para qué se utiliza la ecuación USLE/RUSLE en el diagnóstico del suelo?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Para determinar el contenido total de nutrientes de los cultivos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Para determinar la cantidad de residuos orgánicos que se generan.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Para medir directamente la diversidad de microorganismos viables.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Para estimar la pérdida media anual de suelo por erosión hídrica.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto:
            '¿Qué práctica fortalece la trazabilidad de los datos ambientales registrados?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Agrupar los resultados sin conservar su identificación de origen.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Anotar únicamente los valores finales sin indicar su procedencia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Registrar fecha, lugar, métodos, unidades y responsable del dato.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Reemplazar los registros históricos cuando aparecen nuevos datos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto: '¿En qué consiste la tabulación de variables ecológicas?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'En organizar los datos en matrices según categorías consistentes.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'En modificar los resultados hasta acomodarlos a las expectativas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'En sustituir las mediciones numéricas por opiniones particulares.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'En redactar conclusiones antes de organizar todas las mediciones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto:
            '¿Qué debe incluir un hallazgo técnico sustentado en datos ambientales?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una interpretación subjetiva que no requiera contrastar cifras.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Una descripción con pruebas, métodos y resultados verificables.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Una recomendación general sin registros que permitan validarla.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Una conclusión breve sin metodología ni referencia al contexto.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            '¿Qué criterio debe orientar la selección de una estrategia de restauración edáfica?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La selección del producto ya disponible sin evaluar el terreno.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La repetición de prácticas anteriores sin verificar resultados.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El tipo y grado de degradación identificados en el diagnóstico.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La aplicación de una única técnica en todos los tipos de suelo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto:
            '¿Cuál es el fundamento de la biofertilización en el manejo del suelo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Utilizar microorganismos vivos que facilitan la nutrición vegetal.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Retirar los residuos vegetales para disminuir la materia orgánica.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Intensificar la labranza del suelo para desintegrar los agregados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Aplicar solo sales minerales para eliminar la actividad biológica.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Qué beneficio aportan las coberturas vegetales a la conservación del suelo?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Sustituyen por completo el diagnóstico de las condiciones edáficas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Aumentan la exposición directa del terreno al impacto de la lluvia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Facilitan la pérdida de humedad al dejar todo el suelo descubierto.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Protegen la superficie y ayudan a conservar la humedad del terreno.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto:
            '¿Qué manejo corresponde a los envases vacíos de productos agroquímicos?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Quemarlos en una zona bien aislada al finalizar cada aplicación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Gestionarlos mediante los procedimientos y programas posconsumo.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Enterrarlos junto con los materiales vegetales de la producción.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Incorporarlos a la pila de compost que usa la unidad productiva.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            '¿Qué condiciones son esenciales para desarrollar un proceso de compostaje aeróbico?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Ausencia de oxígeno, exceso de agua y mezcla sin control apropiado.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Exposición continua al sol y eliminación de microorganismos útiles.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Separación absoluta de materiales secos y húmedos durante el ciclo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Equilibrio de materiales, humedad, temperatura y buena oxigenación.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto:
            '¿Qué función cumple la lombricultura en la gestión de residuos orgánicos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Transformar la materia orgánica con lombrices para producir humus.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Eliminar sales solubles mediante procesos exclusivamente químicos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Sustituir todas las prácticas de conservación con riego intensivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Convertir residuos plásticos en recursos reutilizables del predio.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            '¿Qué acción corresponde al cumplimiento ambiental en el manejo de vertimientos rurales?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Descartar registros para simplificar el control de los vertimientos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Realizar descargas sin comprobar bien el destino final de las aguas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Revisar las obligaciones y permisos ambientales que sí correspondan.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Sustituir el seguimiento técnico por acuerdos informales del predio.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Cómo se determina si un tratamiento de suelo requiere un ajuste adaptativo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Se suspenden las evaluaciones cuando se finaliza la aplicación inicial.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Se comparan indicadores con las metas y se ajusta según los resultados.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Se conserva el procedimiento original sin registrar sus efectos reales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Se modifica la intervención solamente por disponibilidad de materiales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
