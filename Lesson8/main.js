const app = Vue.createApp({
  data() {
    return {
      product: 'Socks',
      brand: 'Vue Mastery',
      image: './assets/images/socks_green.jpg',
      inStock: 100,
      details: ['50% cotton', '30% wool', '20% polyester'],
      sizes: ['Small', 'Medium', 'Large', 'Extra Large'],
      description: 'Comfortable and stylish socks perfect for everyday wear.',
      url: 'https://www.example.com/socks',

      variants: [
        { 
          id: 1, 
          color: 'green', 
          image: './assets/images/socks_green.jpg', 
          quantity: 100, 
          onSale: true 
        },
        { 
          id: 2, 
          color: 'blue', 
          image: './assets/images/socks_blue.jpg', 
          quantity: 0, 
          onSale: false 
        }
      ],

      selectedVariant: 0,
      cart: 0
    }
  },
  methods: {
     updateImage(index) {
      this.selectedVariant = index
      const variant = this.variants[index]
      this.inStock = variant.quantity

      if (this.inStock === 0) {
        this.image = './assets/images/Out_of_Stock.jpg'
      } else {
        this.image = variant.image
      }
    },
    addToCart() {
      if (this.inStock > 0) {
        this.cart++ //  increase cart by 1
      }
    },
    removeFromCart() {
      if (this.cart > 0) {
        this.cart-- //  decrease cart by 1
      }
    }
  },
  computed: {
    title() {
      return this.brand + ' ' + this.product
    },
    saleMessage() {
      //  Find the currently selected variant
      const variant = this.variants[this.selectedVariant]

      //  Only show the sale message if variant is on sale and in stock
      if (variant && variant.onSale && variant.quantity > 0) {
        return `${this.brand} ${this.product} (${variant.color}) is on sale!`
      }
      return ''
    }
  }
})
