<template>
  <article
    class="card"
    :class="{ 'card--sold': product.sold }"
  >
    <button
      class="card__media"
      type="button"
      :aria-label="'Подробнее: ' + product.title"
      @click="$emit('open', product)"
    >
      <img
        class="card__image"
        :class="{ 'card__image--framed': !!product.imageFrame }"
        :src="product.image"
        :alt="'«' + product.title + '» ' + product.artist"
        :style="imageStyle"
        width="280"
        height="160"
        loading="lazy"
      />
    </button>

    <div class="card__divider" aria-hidden="true" />

    <button
      class="card__title"
      type="button"
      @click="$emit('open', product)"
    >
      <span class="card__name">«{{ product.title }}»</span>
      <span class="card__artist">{{ product.artist }}</span>
    </button>

    <div class="card__footer">
      <div v-if="product.sold" class="card__sold-label">
        Продана на аукционе
      </div>

      <template v-else>
        <div
          class="card__price-block"
          :class="{ 'card__price-block--single': !product.oldPrice }"
        >
          <span
            v-if="product.oldPrice"
            class="card__old-price"
          >
            {{ formatPrice(product.oldPrice) }}
          </span>
          <span v-if="product.price !== null" class="card__price">
            {{ formatPrice(product.price) }}
          </span>
        </div>

        <BuyButton
          class="card__buy"
          :state="buttonState"
          @click="$emit('buy', product.id)"
        />
      </template>
    </div>

    <div class="card__frame" aria-hidden="true" />
  </article>
</template>

<script lang="ts">
import Vue, { PropType } from 'vue';
import BuyButton from '@/components/BuyButton.vue';
import { Product, BuyButtonState } from '@/types/product';
import { formatPrice } from '@/utils/cart';

export default Vue.extend({
  name: 'ProductCard',
  components: { BuyButton },
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true,
    },
    inCart: {
      type: Boolean,
      default: false,
    },
    processing: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    buttonState(): BuyButtonState {
      if (this.inCart) {
        return 'inCart';
      }
      if (this.processing) {
        return 'processing';
      }
      return 'idle';
    },
    imageStyle(): Record<string, string> {
      const style: Record<string, string> = {
        objectPosition: this.product.imagePosition || 'center center',
      };
      if (this.product.imageFrame) {
        style.width = this.product.imageFrame.width;
        style.left = this.product.imageFrame.left;
      }
      return style;
    },
  },
  methods: {
    formatPrice,
  },
});
</script>

<style lang="scss" scoped>
.card {
  position: relative;
  width: $card-width;
  max-width: 100%;
  height: 328px;
  background-color: $color-bg;
  overflow: hidden;
}

.card--sold {
  opacity: 0.5;
}

.card__frame {
  position: absolute;
  inset: 0;
  z-index: 3;
  border: 1px solid $color-border;
  pointer-events: none;
}

.card__media {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  display: block;
  width: 100%;
  height: 160px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  overflow: hidden;

  &:focus-visible {
    outline: 2px solid $color-btn;
    outline-offset: -2px;
  }
}

.card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
}

.card__image--framed {
  position: absolute;
  top: 0;
  max-width: none;
  height: 100%;
  object-fit: cover;
}

.card__divider {
  position: absolute;
  top: 160px;
  left: 0;
  z-index: 1;
  width: 100%;
  height: 0;
  border-bottom: 1px solid $color-border;
}

.card__title {
  position: absolute;
  top: 180px;
  left: 24px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 220px;
  max-width: calc(100% - 48px);
  height: 54px;
  margin: 0;
  padding: 0;
  border: none;
  background: transparent;
  text-align: left;
  font-family: inherit;
  font-size: 18px;
  font-weight: 400;
  line-height: 27px;
  color: $color-text;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: $color-btn-hover;
  }

  &:focus-visible {
    outline: 2px solid $color-btn;
    outline-offset: 2px;
  }
}

.card__name,
.card__artist {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card__footer {
  position: absolute;
  left: 24px;
  right: 24px;
  bottom: 24px;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
  height: 48px;
}

.card__price-block {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  height: 45px;
}

.card__price-block--single {
  justify-content: center;
  height: 48px;
}

.card__old-price {
  font-size: 14px;
  font-weight: 300;
  line-height: 21px;
  color: $color-old-price;
  text-decoration: line-through;
}

.card__price {
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: $color-text;
  white-space: nowrap;
}

.card__sold-label {
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: $color-text;
  align-self: center;
}

.card__buy {
  flex-shrink: 0;
  width: 118px;
}

@media (max-width: 640px) {
  .card {
    width: 100%;
    max-width: $card-width;
    margin: 0 auto;
  }
}
</style>
