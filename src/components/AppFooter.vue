<template>
  <footer class="footer" id="contacts">
    <div class="footer__inner">
      <nav class="footer__nav" aria-label="Навигация в подвале">
        <ul class="footer__menu">
          <li v-for="link in navLinks" :key="'f-' + link.href">
            <a class="footer__link" :href="link.href">{{ link.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="footer__contacts">
        <a class="footer__contact" href="tel:+78125555555">
          <img
            class="footer__icon"
            :src="phoneIcon"
            width="16"
            height="16"
            alt=""
            aria-hidden="true"
          />
          <span>+7 (812) 555-55-55</span>
        </a>
        <a
          class="footer__contact"
          href="https://yandex.ru/maps/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            class="footer__icon"
            :src="addressIcon"
            width="16"
            height="16"
            alt=""
            aria-hidden="true"
          />
          <span>г. Санкт-Петербург, ул. Ефимова, 3</span>
        </a>
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
import Vue from 'vue';
import { NAV_LINKS } from '@/data/products';
import phoneIcon from '@/assets/icons/phone.svg';
import addressIcon from '@/assets/icons/address.svg';

export default Vue.extend({
  name: 'AppFooter',
  data() {
    return {
      navLinks: NAV_LINKS,
      phoneIcon,
      addressIcon,
    };
  },
});
</script>

<style lang="scss" scoped>
.footer {
  flex-shrink: 0;
  width: 100%;
  background-color: $color-bg-footer;
}

.footer__inner {
  width: 100%;
  max-width: $content-width;
  margin: 0 auto;
  padding: 0 0 0 $content-inset-left;
  min-height: $footer-height;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  box-sizing: border-box;
}

.footer__nav {
  min-width: 0;
}

.footer__menu {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 48px;
}

.footer__link {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.5;
  color: $color-text-muted;
  white-space: nowrap;
  transition: color 0.2s ease, font-size 0.2s ease;

  &:hover {
    color: $color-text;
  }
}

.footer__contacts {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 51px;
  min-width: 0;
}

.footer__contact {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.5;
  color: $color-text-muted;
  white-space: nowrap;
  transition: color 0.2s ease, font-size 0.2s ease;

  &:hover {
    color: $color-text;
  }
}

.footer__icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

@media (max-width: $content-width) {
  .footer__inner {
    padding-right: $header-padding-right;
  }
}

@media (max-width: 1279px) {
  .footer__menu {
    gap: 28px;
  }

  .footer__link,
  .footer__contact {
    font-size: 13px;
  }

  .footer__contacts {
    gap: 28px;
  }
}

@media (max-width: 1100px) {
  .footer__inner {
    padding-left: 48px;
    padding-right: 48px;
  }

  .footer__menu {
    gap: 18px;
  }

  .footer__link,
  .footer__contact {
    font-size: 12px;
  }

  .footer__contacts {
    gap: 18px;
  }
}

@media (max-width: $layout-tablet) {
  .footer__inner {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px 24px;
    gap: 20px;
    min-height: 0;
  }

  .footer__menu {
    gap: 12px 20px;
  }

  .footer__link,
  .footer__contact {
    font-size: 14px;
  }

  .footer__contacts {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    width: 100%;
  }

  .footer__contact {
    white-space: normal;
    max-width: 100%;
  }
}

@media (max-width: $layout-mobile) {
  .footer__inner {
    padding: 24px 16px;
  }
}
</style>
