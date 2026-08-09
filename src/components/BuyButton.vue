<template>
  <button
    class="buy-btn"
    type="button"
    :class="buttonClass"
    :disabled="disabled || state === 'processing' || state === 'inCart'"
    :aria-busy="state === 'processing' ? 'true' : 'false'"
    @click="$emit('click')"
  >
    <template v-if="state === 'idle'">
      <span>Купить</span>
    </template>

    <template v-else-if="state === 'processing'">
      <span class="buy-btn__spinner" aria-hidden="true" />
      <span>Обрабатывается</span>
    </template>

    <template v-else>
      <img
        class="buy-btn__check"
        :src="checkIcon"
        width="20"
        height="20"
        alt=""
        aria-hidden="true"
      />
      <span>В корзине</span>
    </template>
  </button>
</template>

<script lang="ts">
import Vue, { PropType } from 'vue';
import { BuyButtonState } from '@/types/product';
import checkIcon from '@/assets/icons/check.svg';

export default Vue.extend({
  name: 'BuyButton',
  props: {
    state: {
      type: String as PropType<BuyButtonState>,
      required: true,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      checkIcon,
    };
  },
  computed: {
    buttonClass(): Record<string, boolean> {
      return {
        'buy-btn--idle': this.state === 'idle',
        'buy-btn--processing': this.state === 'processing',
        'buy-btn--cart': this.state === 'inCart',
        'buy-btn--disabled': this.disabled,
      };
    },
  },
});
</script>

<style lang="scss" scoped>
.buy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  box-sizing: border-box;
  width: 118px;
  min-width: 118px;
  height: 48px;
  padding: 0 12px;
  border: none;
  border-radius: 0;
  background-color: $color-btn-buy-alt;
  color: $color-btn-text;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.2s ease, opacity 0.2s ease;

  &:hover:not(:disabled) {
    background-color: $color-btn-hover;
  }

  &:focus-visible {
    outline: 2px solid $color-btn;
    outline-offset: 2px;
  }

  &:disabled {
    cursor: default;
  }
}

.buy-btn--processing {
  width: auto;
  min-width: 118px;
  padding: 0 8px;
  gap: 6px;
  font-size: 11px;
  background-color: $color-processing;
  cursor: wait;
}

.buy-btn--cart {
  width: 118px;
  background-color: $color-btn-cart;
  cursor: default;
}

.buy-btn--disabled {
  background-color: $color-btn-disabled;
  cursor: not-allowed;
}

.buy-btn__check {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.buy-btn__spinner {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  border: 2px solid rgba(244, 246, 249, 0.35);
  border-top-color: $color-btn-text;
  border-radius: 50%;
  animation: buy-spin 0.7s linear infinite;
}

@keyframes buy-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
