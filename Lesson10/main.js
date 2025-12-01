const app = Vue.createApp({
  data() {
    return {
      cart: [],  //  Change from number to array
      premium: true
    }
  },
  methods: {
    updateCart(id) {
      this.cart.push(id)  //  Add product ID to cart
    },
    removeFromCart(id) {
      const index = this.cart.indexOf(id)
      if (index !== -1) {
        this.cart.splice(index, 1)  //  Remove one instance of that product ID
      }
    }
  }
})
