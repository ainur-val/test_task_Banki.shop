<template>
  <div class="app">
    <AppHeader
      :search-query="searchQuery"
      @search="onSearch"
      @update:searchQuery="searchQuery = $event"
    />

    <main class="app__main" id="catalog">
      <div class="app__container">
        <h1 class="app__title">Картины эпохи Возрождения</h1>

        <div v-if="filteredProducts.length" class="app__grid">
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
            :in-cart="!!cartState[product.id]"
            :processing="!!processingMap[product.id]"
            @buy="onBuy"
            @open="openModal"
          />
        </div>

        <p v-else class="app__empty">
          По запросу «{{ searchQuery }}» ничего не найдено
        </p>
      </div>
    </main>

    <AppFooter />

    <ProductModal
      v-if="selectedProduct"
      :product="selectedProduct"
      :in-cart="!!cartState[selectedProduct.id]"
      :processing="!!processingMap[selectedProduct.id]"
      @close="closeModal"
      @buy="onBuy"
    />
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import ProductCard from '@/components/ProductCard.vue';
import ProductModal from '@/components/ProductModal.vue';
import { PRODUCTS } from '@/data/products';
import { Product, CartStateMap } from '@/types/product';
import { loadCartState, saveCartState } from '@/utils/cart';

export default Vue.extend({
  name: 'App',
  components: {
    AppHeader,
    AppFooter,
    ProductCard,
    ProductModal,
  },
  data() {
    return {
      products: PRODUCTS as Product[],
      searchQuery: '',
      appliedQuery: '',
      cartState: {} as CartStateMap,
      processingMap: {} as Record<string, boolean>,
      timers: {} as Record<string, ReturnType<typeof setTimeout>>,
      selectedProduct: null as Product | null,
    };
  },
  computed: {
    filteredProducts(): Product[] {
      const q = this.appliedQuery.trim().toLowerCase();
      if (!q) {
        return this.products;
      }
      return this.products.filter((p) => {
        const haystack = `${p.title} ${p.artist} ${p.displayName}`.toLowerCase();
        return haystack.includes(q);
      });
    },
  },
  created() {
    this.cartState = loadCartState();
  },
  beforeDestroy() {
    Object.keys(this.timers).forEach((key) => {
      const timer = this.timers[key];
      if (timer) {
        clearTimeout(timer);
      }
    });
  },
  methods: {
    onSearch(query: string) {
      this.searchQuery = query;
      this.appliedQuery = query;
    },
    onBuy(productId: string) {
      if (this.cartState[productId] || this.processingMap[productId]) {
        return;
      }

      this.$set(this.processingMap, productId, true);

      const existingTimer = this.timers[productId];
      if (existingTimer) {
        clearTimeout(existingTimer);
      }

      const timer = setTimeout(() => {
        this.$set(this.cartState, productId, true);
        saveCartState(this.cartState);
        this.$set(this.processingMap, productId, false);
        this.$delete(this.timers, productId);
      }, 2000);

      this.$set(this.timers, productId, timer);
    },
    openModal(product: Product) {
      this.selectedProduct = product;
      document.body.style.overflow = 'hidden';
    },
    closeModal() {
      this.selectedProduct = null;
      document.body.style.overflow = '';
    },
  },
});
</script>

<style lang="scss">
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: $color-bg;
}

.app__main {
  flex: 1 0 auto;
  padding: 45px 0 64px;
}

.app__container {
  width: 100%;
  max-width: $content-width;
  margin: 0 auto;
  padding: 0 16px;
  box-sizing: border-box;
}

.app__title {
  font-size: 24px;
  font-weight: 700;
  line-height: 36px;
  color: $color-text;
  margin: 0 0 39px;
}

.app__grid {
  display: grid;
  grid-template-columns: repeat(4, $card-width);
  gap: $card-gap;
  justify-content: start;
}

.app__empty {
  font-size: 18px;
  line-height: 27px;
  color: $color-text-muted;
  padding: 48px 0;
}

@media (min-width: $layout-desktop) {
  .app__container {
    width: $content-width;
    max-width: $content-width;
    padding: 0;
  }
}

@media (max-width: $layout-grid-3) {
  .app__title {
    text-align: center;
  }

  .app__grid {
    grid-template-columns: repeat(3, minmax(0, $card-width));
    justify-content: center;
  }
}

@media (max-width: $layout-tablet) {
  .app__main {
    padding: 32px 0 48px;
  }

  .app__title {
    font-size: 20px;
    line-height: 30px;
    margin-bottom: 24px;
    text-align: center;
  }

  .app__grid {
    grid-template-columns: repeat(2, minmax(0, $card-width));
    gap: 24px;
    justify-content: center;
  }
}

@media (max-width: $layout-mobile) {
  .app__container {
    padding: 0 16px;
  }

  .app__title {
    font-size: 18px;
    line-height: 27px;
    text-align: center;
  }

  .app__grid {
    grid-template-columns: minmax(0, $card-width);
    gap: 20px;
    justify-content: center;
  }
}
</style>
