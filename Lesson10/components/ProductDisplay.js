app.component('product-display', {
  props: {
    premium: {
      type: Boolean,
      required: true
    }
  },
  template:
    /*html*/`
    <div class="product-display">
      <div class="product-container">
        <div class="product-image">
          <!-- <img v-bind:src="image"> -->
          <img v-bind:src="image" :class="{ 'out-of-stock-img': inStock === 0 }">
        </div>
        <div class="product-info">
          <h1>{{ title }}</h1>
          <p v-if="saleMessage" class="sale-message">{{ saleMessage }}</p>
          <p v-if="inStock > 10">In Stock</p>
          <p v-else-if="inStock <= 10 && inStock > 0">Almost sold out!</p>
          <p v-else>Out of Stock</p>
          <p>Shipping: {{ shipping }}</p>
          <!-- <p v-if="onSale">On Sale</p> -->
          <p>{{ description }}</p>
          <!-- <a v-bind:href="url" target="_blank">View Product</a> -->
          <div class="color-container">
          <div 
            v-for="(variant, index) in variants" 
            :key="variant.id"
            class="color-circle"
            :style="{ backgroundColor: variant.color }"
            :class="{ active: selectedVariant === index }"
            @click="updateImage(index)"
          ></div>
        </div>
          <product-details :details="details"></product-details>
          <!-- <h3>Available Sizes:</h3> -->
          <!-- <ul>
            <li v-for="size in sizes" :key="size">{{ size }}</li>
          </ul> -->
          <div class="button-group">
          <button 
            class="button add" 
            @click="addToCart" 
            :disabled="inStock === 0"
          >Add to Cart
          </button>
          <button 
            class="button remove" 
            @click="removeFromCart" 
            :disabled="inStock === 0"
          >Remove from Cart
          </button>
        </div>
        </div>
      </div>
    </div>`,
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
          onSale: false
        },
        {
          id: 2,
          color: 'blue',
          image: './assets/images/socks_blue.jpg',
          quantity: 2,
          onSale: true
        }
      ],

      selectedVariant: 0,
    }
  },
  methods: {
    updateImage(index) {
      this.selectedVariant = index
      const variant = this.variants[index]

      this.inStock = variant.quantity

      // Change image based on stock
      if (this.inStock === 0) {
        this.image = './assets/images/Out_of_Stock.jpg'
      } else {
        this.image = variant.image
      }
    },
    addToCart() {
    if (this.inStock > 0) {
      const id = this.variants[this.selectedVariant].id
      this.$emit('add-to-cart', id)
    }
  },
  removeFromCart() {
    if (this.inStock > 0) {
      const id = this.variants[this.selectedVariant].id
      this.$emit('remove-from-cart', id)
      }
    }
  },
  computed: {
    title() {
      return this.brand + ' ' + this.product
    },
    saleMessage() {
      //  Find the currently selected variant
      const variant = this.variants.find(v => v.id === this.selectedVariant)

      //  Only show the sale message if variant is on sale and in stock
      if (variant && variant.onSale && variant.quantity > 0) {
        return `${this.brand} ${this.product} (${variant.color}) is on sale!`
      }
      return ''
    },
    shipping() {
      if (this.premium) {
        return 'Free'
      }
      return '$2.99'
    },
  }
})