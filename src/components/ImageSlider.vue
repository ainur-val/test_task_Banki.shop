<template>
  <div
    class="slider"
    @keydown.left.prevent="prev"
    @keydown.right.prevent="next"
  >
    <div class="slider__viewport">
      <div
        class="slider__track"
        :style="{ transform: 'translateX(-' + currentIndex * 100 + '%)' }"
      >
        <div
          v-for="(slide, index) in slides"
          :key="index"
          class="slider__slide"
        >
          <img
            class="slider__image"
            :src="slide.src"
            :alt="slide.alt || ('Изображение ' + (index + 1))"
            :style="{ objectPosition: slide.objectPosition || 'center' }"
            width="560"
            height="320"
            draggable="false"
          />
        </div>
      </div>

      <button
        v-if="slides.length > 1"
        class="slider__arrow slider__arrow--prev"
        type="button"
        aria-label="Предыдущее изображение"
        @click="prev"
      >
        ‹
      </button>
      <button
        v-if="slides.length > 1"
        class="slider__arrow slider__arrow--next"
        type="button"
        aria-label="Следующее изображение"
        @click="next"
      >
        ›
      </button>
    </div>

    <div v-if="slides.length > 1" class="slider__footer">
      <div class="slider__dots" role="tablist" aria-label="Слайды галереи">
        <button
          v-for="(slide, index) in slides"
          :key="'dot-' + index"
          class="slider__dot"
          type="button"
          role="tab"
          :class="{ 'slider__dot--active': index === currentIndex }"
          :aria-selected="index === currentIndex ? 'true' : 'false'"
          :aria-label="'Слайд ' + (index + 1)"
          @click="goTo(index)"
        />
      </div>
      <p class="slider__caption">
        {{ currentCaption }}
        <span class="slider__counter">{{ currentIndex + 1 }} / {{ slides.length }}</span>
      </p>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from 'vue';
import { GallerySlide } from '@/types/product';

export default Vue.extend({
  name: 'ImageSlider',
  props: {
    slides: {
      type: Array as PropType<GallerySlide[]>,
      required: true,
    },
  },
  data() {
    return {
      currentIndex: 0,
    };
  },
  computed: {
    currentCaption(): string {
      const slide = this.slides[this.currentIndex];
      return (slide && slide.alt) || '';
    },
  },
  watch: {
    slides() {
      this.currentIndex = 0;
    },
  },
  methods: {
    goTo(index: number) {
      if (index < 0 || index >= this.slides.length) {
        return;
      }
      this.currentIndex = index;
    },
    prev() {
      if (this.slides.length < 2) {
        return;
      }
      this.currentIndex =
        this.currentIndex === 0
          ? this.slides.length - 1
          : this.currentIndex - 1;
    },
    next() {
      if (this.slides.length < 2) {
        return;
      }
      this.currentIndex =
        this.currentIndex === this.slides.length - 1
          ? 0
          : this.currentIndex + 1;
    },
  },
});
</script>

<style lang="scss" scoped>
.slider {
  width: 100%;
}

.slider__viewport {
  position: relative;
  width: 100%;
  height: 320px;
  overflow: hidden;
  background: #2a2422;
}

.slider__track {
  display: flex;
  height: 100%;
  transition: transform 0.35s ease;
  will-change: transform;
}

.slider__slide {
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
}

.slider__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
}

.slider__arrow {
  position: absolute;
  top: 50%;
  z-index: 2;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border: none;
  background: rgba(246, 243, 243, 0.92);
  color: $color-text;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background: $color-white;
    color: $color-btn;
  }

  &:focus-visible {
    outline: 2px solid $color-btn;
    outline-offset: 2px;
  }
}

.slider__arrow--prev {
  left: 12px;
}

.slider__arrow--next {
  right: 12px;
}

.slider__footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 16px 0;
  background: $color-bg;
}

.slider__dots {
  display: flex;
  gap: 8px;
}

.slider__dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: $color-border;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;

  &:hover {
    background: $color-btn-hover;
  }

  &:focus-visible {
    outline: 2px solid $color-btn;
    outline-offset: 2px;
  }
}

.slider__dot--active {
  background: $color-btn;
  transform: scale(1.2);
}

.slider__caption {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: $color-text-muted;
}

.slider__counter {
  color: $color-placeholder;
  white-space: nowrap;
}

@media (max-width: 480px) {
  .slider__viewport {
    height: 220px;
  }

  .slider__arrow {
    width: 36px;
    height: 36px;
    font-size: 24px;
  }
}
</style>
