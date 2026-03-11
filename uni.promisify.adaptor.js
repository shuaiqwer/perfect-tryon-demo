uni.addInterceptor({
  returnValue(result) {
    if (result && result.then) {
      return result
    }

    return Promise.resolve(result)
  }
})