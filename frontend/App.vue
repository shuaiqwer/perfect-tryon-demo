<script>
export default {
  onLaunch() {
    console.log('AI Try-On App Launch')
  }
}
</script>

<style lang="scss">
page {
  min-height: 100%;
  background: #F4F3F0;
  background-image: 
    radial-gradient(circle at 10% 20%, rgba(211, 185, 149, 0.08), transparent 30%),
    radial-gradient(circle at 90% 80%, rgba(132, 131, 126, 0.05), transparent 30%),
    linear-gradient(180deg, #F8F7F4 0%, #F1F0EC 100%);
  color: #121212;
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
}

view,
text,
button,
image {
  box-sizing: border-box;
}
</style>