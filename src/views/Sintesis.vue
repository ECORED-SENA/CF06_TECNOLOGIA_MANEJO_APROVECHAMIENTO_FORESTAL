<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      p La síntesis integra los conceptos principales desarrollados en el componente formativo:
      .row.justify-content-center
        .col-lg-10.mb-5.bgs.p-4.brad
          figure
            img(src="@/assets/curso/sintesis.svg", alt="El mapa conceptual del componente formativo Diagnóstico integral y gestión de datos ambientales en unidades productivas presenta siete ejes temáticos relacionados con la evaluación, conservación y manejo sostenible del suelo. Comprende la interpretación del diagnóstico integral mediante el análisis de las condiciones biofísicas, productivas, socioeconómicas y ambientales; la identificación de indicadores de degradación del suelo, como erosión, pérdida de materia orgánica, salinización, compactación y disminución de la biodiversidad microbiana; y la aplicación de metodologías para valorar el daño edáfico. Asimismo, integra la gestión de información técnica mediante el registro, la organización, el análisis y la documentación de datos ambientales. Incluye la formulación de planes de tratamiento y conservación del suelo, fundamentados en prácticas de restauración edáfica y principios agroecológicos, así como la gestión ambiental predial mediante el manejo de residuos, el compostaje y la lombricultura. Finalmente, incorpora la normativa ambiental de saneamiento rural y los mecanismos de seguimiento, evaluación y mejora continua para determinar la efectividad de los tratamientos y fortalecer la sostenibilidad de las unidades productivas.")
        .col-auto
          a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
            .anexo__icono
              img(src="@/assets/bullets/icono-pdf.svg")
            .anexo__texto
              p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
