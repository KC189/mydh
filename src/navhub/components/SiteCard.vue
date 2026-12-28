<script setup>
import { computed, ref } from 'vue';
import IconBase from './IconBase.vue';
import { avatarGradient, avatarInitial } from '../avatar.js';

const props = defineProps({
  site: { type: Object, required: true },
  lazyload: { type: Boolean, default: true },
  favoriteable: { type: Boolean, default: true },
  favorite: { type: Boolean, default: false },
});
const emit = defineEmits(['open', 'favorite']);
const imageFailed = ref(false);
const onImageError = () => {
  if (imageFailed.value) return;
  window.setTimeout(() => { imageFailed.value = true; }, 0);
};
const showImage = computed(() => props.site.image && !imageFailed.value);
const initial = computed(() => avatarInitial(props.site.title));
const avatarStyle = computed(() => ({ backgroundImage: avatarGradient(props.site.title) }));
</script>

<template>
  <article class="group relative">
    <a
      :href="props.site.permalink"
      class="relative flex min-h-[104px] items-center gap-3 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3.5 transition-[border-color,box-shadow] duration-200 hover:border-blue-300 hover:shadow-[0_8px_24px_rgba(36,55,86,0.07)] sm:min-h-[96px] sm:p-4 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
      @click.prevent="emit('open', props.site)"
    >
      <div
        class="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl text-lg font-bold leading-none text-white sm:h-12 sm:w-12"
        :class="showImage ? 'border border-slate-200/80 bg-white dark:border-slate-700' : 'shadow-sm'"
        :style="showImage ? null : avatarStyle"
      >
        <img
          v-if="showImage"
          :src="props.site.image"
          :alt="`${props.site.title} 图标`"
          class="h-full w-full object-contain p-0.5"
          :loading="props.lazyload ? 'lazy' : 'eager'"
          @error="onImageError"
        >
        <span v-else>{{ initial }}</span>
      </div>
      <div class="min-w-0 flex-1">
        <h3 class="truncate pr-7 text-sm font-semibold leading-6 text-slate-800 transition-colors group-hover:text-nav-blue dark:text-slate-100">{{ props.site.title }}</h3>
        <p class="mt-1 line-clamp-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{{ props.site.description || '查看工具详情' }}</p>
        <div class="mt-1.5 flex justify-end">
          <a
            :href="props.site.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 rounded-lg bg-nav-soft px-2 py-1 text-[11px] font-semibold leading-none text-nav-blue transition-colors hover:bg-nav-blue hover:text-white dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-500 dark:hover:text-white"
            :aria-label="`直达 ${props.site.title}`"
            :title="`直达 ${props.site.url}`"
            @click.stop
          >
            <IconBase name="external" :size="11" />
            <span>直达</span>
          </a>
        </div>
      </div>
    </a>
    <button
      v-if="props.favoriteable"
      type="button"
      class="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-lg transition-colors hover:bg-amber-50 hover:text-amber-500 dark:hover:bg-amber-950/40"
      :class="props.favorite ? 'fill-current text-amber-500' : 'text-slate-300 dark:text-slate-600'"
      :aria-label="props.favorite ? `取消收藏${props.site.title}` : `收藏${props.site.title}`"
      :aria-pressed="props.favorite"
      @click.stop="emit('favorite', props.site)"
    >
      <IconBase name="star" :size="15" />
    </button>
  </article>
</template>
