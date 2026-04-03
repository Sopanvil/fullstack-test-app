/**
 * Все SVG-иконки приложения — только здесь (stroke, currentColor).
 */
import { h, type FunctionalComponent } from 'vue';

type IconProps = {
  size?: number;
  class?: string;
  'aria-hidden'?: boolean | 'true';
};

const svgAttrs = (size: number, className: string | undefined, ariaHidden: IconProps['aria-hidden']) => ({
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  width: size,
  height: size,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  class: className,
  'aria-hidden': ariaHidden === true || ariaHidden === 'true' ? true : undefined,
  focusable: 'false' as const,
});

/** Стрелка вправо (ссылки, chevron) */
export const IconChevronRight: FunctionalComponent<IconProps> = (props) =>
  h(
    'svg',
    svgAttrs(props.size ?? 16, props.class, props['aria-hidden']),
    h('path', { d: 'm9 18 6-6-6-6' }),
  );

/** Дом / главная */
export const IconHome: FunctionalComponent<IconProps> = (props) =>
  h(
    'svg',
    svgAttrs(props.size ?? 16, props.class, props['aria-hidden']),
    [
      h('path', { d: 'm3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }),
      h('path', { d: 'M9 22V12h6v10' }),
    ],
  );

/** Сетка / дашборд */
export const IconLayoutGrid: FunctionalComponent<IconProps> = (props) =>
  h(
    'svg',
    svgAttrs(props.size ?? 16, props.class, props['aria-hidden']),
    [
      h('rect', { width: 7, height: 7, x: 3, y: 3, rx: 1 }),
      h('rect', { width: 7, height: 7, x: 14, y: 3, rx: 1 }),
      h('rect', { width: 7, height: 7, x: 14, y: 14, rx: 1 }),
      h('rect', { width: 7, height: 7, x: 3, y: 14, rx: 1 }),
    ],
  );

/** Щит / админ */
export const IconShield: FunctionalComponent<IconProps> = (props) =>
  h(
    'svg',
    svgAttrs(props.size ?? 16, props.class, props['aria-hidden']),
    h('path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10' }),
  );

/** Выход */
export const IconLogOut: FunctionalComponent<IconProps> = (props) =>
  h(
    'svg',
    svgAttrs(props.size ?? 16, props.class, props['aria-hidden']),
    [
      h('path', { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' }),
      h('polyline', { points: '16 17 21 12 16 7' }),
      h('line', { x1: '21', x2: '9', y1: '12', y2: '12' }),
    ],
  );

export const appIconMap = {
  'chevron-right': IconChevronRight,
  home: IconHome,
  'layout-grid': IconLayoutGrid,
  shield: IconShield,
  'log-out': IconLogOut,
} as const;

export type AppIconName = keyof typeof appIconMap;
