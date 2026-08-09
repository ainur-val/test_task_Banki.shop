<template>
  <header class="header">
    <div class="header__inner">
      <nav class="header__nav" aria-label="Основная навигация">
        <ul class="header__menu">
          <li v-for="link in navLinks" :key="link.href">
            <a class="header__link" :href="link.href">{{ link.label }}</a>
          </li>
        </ul>
      </nav>

      <SearchBar
        class="header__search"
        :value="searchQuery"
        @input="$emit('update:searchQuery', $event)"
        @search="$emit('search', $event)"
      />

      <button
        class="header__burger"
        type="button"
        :aria-expanded="menuOpen ? 'true' : 'false'"
        aria-controls="mobile-menu"
        :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'"
        @click="toggleMenu"
      >
        <span class="header__burger-line" />
        <span class="header__burger-line" />
        <span class="header__burger-line" />
      </button>
    </div>

    <nav
      id="mobile-menu"
      class="header__mobile"
      :class="{ 'header__mobile--open': menuOpen }"
      aria-label="Мобильная навигация"
    >
      <ul class="header__mobile-menu">
        <li v-for="link in navLinks" :key="'m-' + link.href">
          <a
            class="header__mobile-link"
            :href="link.href"
            @click="closeMenu"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
      <div class="header__mobile-search">
        <SearchBar
          :value="searchQuery"
          @input="$emit('update:searchQuery', $event)"
          @search="$emit('search', $event)"
        />
      </div>
    </nav>
  </header>
</template>

<script lang="ts">
import Vue from 'vue';
import SearchBar from '@/components/SearchBar.vue';
import { NAV_LINKS } from '@/data/products';

export default Vue.extend({
  name: 'AppHeader',
  components: { SearchBar },
  props: {
    searchQuery: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      navLinks: NAV_LINKS,
      menuOpen: false,
    };
  },
  watch: {
    menuOpen(isOpen: boolean) {
      if (isOpen) {
        this.$nextTick(() => {
          document.addEventListener('click', this.onOutsideClick);
        });
      } else {
        document.removeEventListener('click', this.onOutsideClick);
      }
    },
  },
  beforeDestroy() {
    document.removeEventListener('click', this.onOutsideClick);
  },
  methods: {
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
    },
    closeMenu() {
      this.menuOpen = false;
    },
    onOutsideClick(event: MouseEvent) {
      const target = event.target as Node | null;
      if (target && this.$el && !this.$el.contains(target)) {
        this.closeMenu();
      }
    },
  },
});
</script>

<style lang="scss" scoped>
.header {
  position: relative;
  background-color: $color-bg;
  border-bottom: 1px solid $color-border;
}

.header__inner {
  width: 100%;
  max-width: $content-width;
  margin: 0 auto;
  padding: 0 0 0 $content-inset-left;
  height: $header-height;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  box-sizing: border-box;
}

@media (max-width: $content-width) {
  .header__inner {
    padding-right: $header-padding-right;
  }
}

.header__nav {
  flex: 1 1 auto;
  min-width: 0;
}

.header__menu {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 48px;
}

.header__link {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.5;
  color: $color-text;
  white-space: nowrap;
  transition: color 0.2s ease, font-size 0.2s ease;

  &:hover {
    color: $color-btn-hover;
  }

  &:focus-visible {
    outline: 2px solid $color-btn;
    outline-offset: 4px;
  }
}

.header__search {
  flex: 0 1 auto;
  min-width: 0;
  max-width: $search-width;
}

.header__burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  padding: 8px;
  border: 1px solid $color-border;
  background: $color-white;
  cursor: pointer;
}

.header__burger-line {
  display: block;
  width: 100%;
  height: 2px;
  background: $color-text;
}

.header__mobile {
  display: none;
}

@media (max-width: 1279px) {
  .header__inner {
    gap: 16px;
  }

  .header__menu {
    gap: 28px;
  }

  .header__link {
    font-size: 13px;
  }
}

@media (max-width: 1100px) {
  .header__inner {
    padding-left: 48px;
    padding-right: $header-padding-right;
  }

  .header__menu {
    gap: 18px;
  }

  .header__link {
    font-size: 12px;
  }
}

@media (max-width: 900px) {
  .header__inner {
    gap: 12px;
    padding-left: 32px;
    padding-right: $header-padding-right;
  }

  .header__menu {
    gap: 12px;
  }

  .header__link {
    font-size: 11px;
  }
}

@media (max-width: $layout-mobile) {
  .header__inner {
    height: 56px;
    padding: 0 16px;
  }

  .header__nav,
  .header__search {
    display: none;
  }

  .header__burger {
    display: flex;
    margin-left: auto;
  }

  .header__mobile {
    display: block;
    max-height: 0;
    overflow: hidden;
    background: $color-bg;
    transition: max-height 0.3s ease;
  }

  .header__mobile--open {
    max-height: 640px;
  }

  .header__mobile-menu {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px 16px 8px;
  }

  .header__mobile-link {
    font-size: 14px;
    line-height: 21px;
    color: $color-text;
  }

  .header__mobile-search {
    padding: 8px 16px 24px;
  }
}
</style>
