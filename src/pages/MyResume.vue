<template>
  <div class="page-wrapper">
    <div class="page">
      <div class="page-inner">
        <material-dark />
      </div>
    </div>
  </div>
</template>

<script>
import MaterialDark from '../resumes/material-dark.vue';
export default {
  components: [MaterialDark],
};
</script>

<style scoped>
.page-inner {
  height: 100%;
  width: 100%;
}
.page-wrapper {
  overflow-x: hidden;
  background: #cccccc;
  margin: 0;
  padding: 0;
  -webkit-print-color-adjust: exact;
  box-sizing: border-box;
}

.resume {
  height: 100%;
  width: 100%;
}

.page {
  background: white;
  position: relative;
  width: 21cm;
  height: 29.68cm;
  display: block;
  page-break-after: auto;
  overflow: hidden;
}
</style>
