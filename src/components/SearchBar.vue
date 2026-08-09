<template>
  <form class="search" role="search" @submit.prevent="onSubmit">
    <label class="visually-hidden" for="search-input">
      Поиск по названию картины
    </label>
    <input
      id="search-input"
      class="search__input"
      type="search"
      :value="value"
      :placeholder="placeholderText"
      autocomplete="off"
      @input="onInput"
    />
    <button class="search__btn" type="submit">Найти</button>
  </form>
</template>

<script lang="ts">
import Vue from 'vue';

const PLACEHOLDER_FULL = 'Поиск по названию картины';
const PLACEHOLDER_SHORT = 'Поиск картины';
const PLACEHOLDER_MINI = 'Поиск';

export default Vue.extend({
  name: 'SearchBar',
  props: {
    value: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      placeholderMode: 'full' as 'full' | 'short' | 'mini',
      mediaShort: null as MediaQueryList | null,
      mediaMini: null as MediaQueryList | null,
    };
  },
  computed: {
    placeholderText(): string {
      if (this.placeholderMode === 'mini') {
        return PLACEHOLDER_MINI;
      }
      if (this.placeholderMode === 'short') {
        return PLACEHOLDER_SHORT;
      }
      return PLACEHOLDER_FULL;
    },
  },
  mounted() {
    if (typeof window === 'undefined' || !window.matchMedia) {
      this.placeholderMode = 'full';
      return;
    }

    this.mediaMini = window.matchMedia('(max-width: 480px)');
    this.mediaShort = window.matchMedia('(max-width: 900px)');
    this.syncPlaceholder();

    this.bindMedia(this.mediaMini);
    this.bindMedia(this.mediaShort);
  },
  beforeDestroy() {
    this.unbindMedia(this.mediaMini);
    this.unbindMedia(this.mediaShort);
  },
  methods: {
    bindMedia(mq: MediaQueryList | null) {
      if (!mq) {
        return;
      }
      if (mq.addEventListener) {
        mq.addEventListener('change', this.syncPlaceholder);
      } else {
        mq.addListener(this.syncPlaceholder);
      }
    },
    unbindMedia(mq: MediaQueryList | null) {
      if (!mq) {
        return;
      }
      if (mq.removeEventListener) {
        mq.removeEventListener('change', this.syncPlaceholder);
      } else {
        mq.removeListener(this.syncPlaceholder);
      }
    },
    syncPlaceholder() {
      if (this.mediaMini && this.mediaMini.matches) {
        this.placeholderMode = 'mini';
      } else if (this.mediaShort && this.mediaShort.matches) {
        this.placeholderMode = 'short';
      } else {
        this.placeholderMode = 'full';
      }
    },
    onInput(event: Event) {
      const target = event.target as HTMLInputElement;
      this.$emit('input', target.value);
      this.$emit('search', target.value);
    },
    onSubmit() {
      this.$emit('search', this.value);
    },
  },
});
</script>

<style lang="scss" scoped>
.search {
  display: flex;
  width: $search-width;
  height: 48px;
  max-width: 100%;
}

.search__input {
  flex: 1 1 auto;
  min-width: 0;
  box-sizing: border-box;
  height: 48px;
  padding: 0 16px 2px;
  border: 1px solid $color-border;
  border-right: none;
  background: transparent;
  font-size: 14px;
  font-weight: 400;
  line-height: 44px;
  color: $color-text;
  outline: none;
  appearance: none;
  -webkit-appearance: none;

  &::placeholder {
    color: $color-placeholder;
    opacity: 1;
    line-height: 44px;
  }

  &:focus {
    border-color: $color-border-active;
  }

  &::-webkit-search-cancel-button {
    -webkit-appearance: none;
  }
}

.search__btn {
  flex: 0 0 $search-btn-width;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: $search-btn-width;
  height: 48px;
  padding: 0 0 2px;
  border: none;
  background-color: $color-btn;
  color: $color-white;
  font-size: 14px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: $color-btn-hover;
  }

  &:focus-visible {
    outline: 2px solid $color-btn;
    outline-offset: 2px;
  }

  &:active {
    background-color: $color-btn-cart;
  }
}

@media (max-width: 1100px) {
  .search {
    width: 340px;
  }

  .search__input {
    padding: 0 12px 2px;
    font-size: 13px;
  }

  .search__btn {
    flex: 0 0 88px;
    width: 88px;
    font-size: 13px;
  }
}

@media (max-width: 900px) {
  .search {
    width: 280px;
  }

  .search__input {
    font-size: 12px;
  }

  .search__btn {
    flex: 0 0 72px;
    width: 72px;
    font-size: 12px;
  }
}

@media (max-width: $layout-mobile) {
  .search {
    width: 100%;
  }

  .search__input {
    font-size: 14px;
    padding: 0 16px 2px;
  }

  .search__btn {
    flex: 0 0 100px;
    width: 100px;
    font-size: 14px;
  }
}
</style>
