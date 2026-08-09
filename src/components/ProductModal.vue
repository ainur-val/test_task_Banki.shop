<template>
  <div
    class="modal"
    role="dialog"
    aria-modal="true"
    :aria-labelledby="'modal-title-' + product.id"
    @keydown.esc.prevent="$emit('close')"
  >
    <div class="modal__backdrop" @click="$emit('close')" />

    <div
      class="modal__dialog"
      ref="dialog"
      tabindex="-1"
      @keydown.left.stop="onSliderKey('prev')"
      @keydown.right.stop="onSliderKey('next')"
    >
      <button
        class="modal__close"
        type="button"
        aria-label="Закрыть"
        @click="$emit('close')"
      >
        <span aria-hidden="true">&times;</span>
      </button>

      <ImageSlider ref="slider" :slides="product.images" />

      <div class="modal__content">
        <h2
          :id="'modal-title-' + product.id"
          class="modal__title"
        >
          «{{ product.title }}»
        </h2>
        <p class="modal__artist">{{ product.artist }}</p>
        <p class="modal__description">{{ product.description }}</p>

        <div class="modal__footer">
          <div v-if="product.sold" class="modal__sold">
            Продана на аукционе
          </div>

          <template v-else>
            <div class="modal__prices">
              <span
                v-if="product.oldPrice"
                class="modal__old-price"
              >
                {{ formatPrice(product.oldPrice) }}
              </span>
              <span v-if="product.price !== null" class="modal__price">
                {{ formatPrice(product.price) }}
              </span>
            </div>

            <BuyButton
              :state="buttonState"
              @click="$emit('buy', product.id)"
            />
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from 'vue';
import BuyButton from '@/components/BuyButton.vue';
import ImageSlider from '@/components/ImageSlider.vue';
import { Product, BuyButtonState } from '@/types/product';
import { formatPrice } from '@/utils/cart';

export default Vue.extend({
  name: 'ProductModal',
  components: { BuyButton, ImageSlider },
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
  },
  mounted() {
    this.$nextTick(() => {
      const dialog = this.$refs.dialog as HTMLElement | undefined;
      if (dialog) {
        dialog.focus();
      }
    });
  },
  methods: {
    formatPrice,
    onSliderKey(direction: 'prev' | 'next') {
      const slider = this.$refs.slider as
        | { prev: () => void; next: () => void }
        | undefined;
      if (!slider) {
        return;
      }
      if (direction === 'prev') {
        slider.prev();
      } else {
        slider.next();
      }
    },
  },
});
</script>

<style lang="scss" scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
}

.modal__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(52, 48, 48, 0.55);
  animation: modal-fade 0.2s ease;
}

.modal__dialog {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 560px;
  max-height: calc(100vh - 48px);
  overflow-y: auto;
  background: $color-bg;
  border: 1px solid $color-border;
  outline: none;
  animation: modal-rise 0.25s ease;
}

.modal__close {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 3;
  width: 40px;
  height: 40px;
  border: none;
  background: rgba(246, 243, 243, 0.92);
  color: $color-text;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background: $color-white;
  }

  &:focus-visible {
    outline: 2px solid $color-btn;
  }
}

.modal__content {
  padding: 16px 28px 28px;
}

.modal__title {
  font-size: 24px;
  font-weight: 700;
  line-height: 36px;
  color: $color-text;
}

.modal__artist {
  margin-top: 4px;
  font-size: 18px;
  font-weight: 400;
  line-height: 27px;
  color: $color-text-muted;
}

.modal__description {
  margin-top: 16px;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: $color-text;
}

.modal__footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid $color-border;
}

.modal__prices {
  display: flex;
  flex-direction: column;
}

.modal__old-price {
  font-size: 14px;
  font-weight: 300;
  line-height: 21px;
  color: $color-old-price;
  text-decoration: line-through;
}

.modal__price {
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: $color-text;
}

.modal__sold {
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: $color-text;
}

@keyframes modal-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes modal-rise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 480px) {
  .modal__content {
    padding: 12px 16px 24px;
  }

  .modal__title {
    font-size: 20px;
    line-height: 30px;
  }

  .modal__footer {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
