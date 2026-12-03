/* @ds-bundle: {"format":4,"namespace":"CyfroweDesignSystem_7dee56","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"Price","sourcePath":"components/commerce/Price.jsx"},{"name":"PriceOld","sourcePath":"components/commerce/Price.jsx"},{"name":"PriceDiscount","sourcePath":"components/commerce/Price.jsx"},{"name":"ProductCard","sourcePath":"components/commerce/ProductCard.jsx"},{"name":"PromotionLabel","sourcePath":"components/commerce/PromotionLabel.jsx"},{"name":"Rating","sourcePath":"components/commerce/Rating.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"Spinner","sourcePath":"components/feedback/Spinner.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"CheckboxListItem","sourcePath":"components/forms/CheckboxListItem.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"RadioListItem","sourcePath":"components/forms/RadioListItem.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"TextField","sourcePath":"components/forms/TextField.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"Header","sourcePath":"components/layout/Header.jsx"},{"name":"Breadcrumbs","sourcePath":"components/navigation/Breadcrumbs.jsx"},{"name":"Link","sourcePath":"components/navigation/Link.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"38aa7c9e04f6","components/buttons/Button.jsx":"03089815130e","components/commerce/Price.jsx":"d32887e95716","components/commerce/ProductCard.jsx":"2c71aa975db9","components/commerce/PromotionLabel.jsx":"1e387bada7fd","components/commerce/Rating.jsx":"e09804565278","components/feedback/Alert.jsx":"e30b35c464aa","components/feedback/Spinner.jsx":"2477580cf4fd","components/feedback/Tooltip.jsx":"bb33082b087f","components/forms/Checkbox.jsx":"6a463db01e97","components/forms/CheckboxListItem.jsx":"9b5480eb2556","components/forms/Radio.jsx":"9e8c5f175018","components/forms/RadioListItem.jsx":"e72ca3855f2e","components/forms/Select.jsx":"c6a932eb6ac9","components/forms/TextField.jsx":"9f11419b088a","components/forms/Textarea.jsx":"a1f3ca4c0eb3","components/layout/Header.jsx":"81403de52e0f","components/navigation/Breadcrumbs.jsx":"3f4f6577af80","components/navigation/Link.jsx":"783c3d8948e7","ui_kits/storefront/Footer.jsx":"5c3e62fdda82","ui_kits/storefront/HomePage.jsx":"f586d4bc4cf6","ui_kits/storefront/ListingPage.jsx":"9b54604bfb6b","ui_kits/storefront/ProductPage.jsx":"f2f34d7a4043","ui_kits/storefront/StoreHeader.jsx":"dcb9c971cc77","ui_kits/storefront/data.js":"da40ab4df27f"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.CyfroweDesignSystem_7dee56 = window.CyfroweDesignSystem_7dee56 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Cyfrowe wordmark — the "cyfrowe" lettering inside its thin rounded frame.
 * SVG is inlined so it renders anywhere regardless of asset paths. Recolour
 * via the `color` prop (defaults to currentColor → black on light surfaces,
 * pass white/neutral for dark backgrounds).
 */
function Logo({
  height = 36,
  color = 'currentColor',
  title = 'Cyfrowe.pl',
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: "0 0 184.25 61.41",
    height: height,
    role: "img",
    "aria-label": title,
    style: {
      display: 'block',
      width: 'auto',
      ...style
    },
    fill: color
  }, rest), /*#__PURE__*/React.createElement("title", null, title), /*#__PURE__*/React.createElement("path", {
    d: "m182.64,1.62v58.22H1.64V1.62h181m1.62-1.62H0v61.41h184.26V0Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m25.68,35.59c.2.18.31.45.29.72-.03.28-.14.54-.32.75-.54.58-1.18,1.05-1.89,1.4-.9.47-1.91.71-2.93.68-.95.02-1.9-.16-2.78-.52-.76-.32-1.44-.8-2-1.4-.55-.59-.98-1.29-1.24-2.06-.27-.8-.41-1.64-.41-2.48v-4c0-.85.15-1.69.45-2.48.28-.77.72-1.47,1.29-2.06.57-.6,1.25-1.07,2-1.4.85-.36,1.77-.54,2.69-.52,1.71-.03,3.36.64,4.57,1.84.2.2.32.47.32.76,0,.28-.11.56-.32.75l-.68.68c-.32.41-.92.47-1.32.15-.06-.04-.11-.09-.15-.15-.3-.26-.64-.47-1-.63-.43-.18-.89-.27-1.35-.27-.94-.09-1.86.28-2.47,1-.51.69-.78,1.53-.76,2.39v4c0,.44.06.88.16,1.31.1.4.28.78.54,1.1.27.32.61.57,1,.73.49.19,1.01.29,1.54.27.56.01,1.12-.12,1.62-.39.38-.22.74-.47,1.08-.76.36-.42.99-.46,1.41-.1.04.03.07.06.1.1l.56.59Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m38.72,39.14c0-.24-.12-.35-.36-.35h-3.34c-.83,0-1.66-.14-2.44-.45-.71-.28-1.36-.7-1.9-1.24-.54-.54-.95-1.18-1.22-1.89-.29-.76-.44-1.56-.43-2.37v-9.14c-.02-.29.09-.57.28-.79.21-.2.5-.3.79-.28h1.08c.29-.02.58.08.79.28.2.21.3.5.29.79v9.14c-.14,1.47.94,2.77,2.41,2.91.17.02.34.02.5,0h3.23c.18.02.34-.1.36-.27,0-.03,0-.06,0-.09v-11.69c-.01-.29.09-.58.29-.79.21-.2.5-.3.79-.28h1.08c.55-.04,1.03.37,1.07.92,0,.05,0,.1,0,.15v17c0,.88-.15,1.76-.46,2.58-.3.79-.75,1.52-1.33,2.14-.6.62-1.33,1.1-2.13,1.42-.87.37-1.81.56-2.76.54-1.01.02-2.02-.1-3-.37-.76-.23-1.49-.56-2.16-1-.24-.15-.43-.38-.52-.65-.08-.26-.05-.55.09-.79l.43-.82c.18-.48.7-.72,1.18-.55.08.03.15.07.22.12.53.29,1.08.53,1.65.71.7.21,1.43.31,2.16.29.98.09,1.95-.28,2.62-1,.56-.77.84-1.72.79-2.67l-.05-1.51Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m49.22,38.84c-.55.05-1.03-.36-1.08-.91,0-.06,0-.11,0-.17v-11.72c.02-.18-.1-.34-.28-.36-.02,0-.05,0-.07,0h-1.8c-.55.05-1.03-.36-1.08-.91,0-.06,0-.11,0-.17v-.9c-.01-.29.09-.58.29-.79.21-.2.5-.3.79-.28h1.8c.18.02.33-.11.35-.29,0-.02,0-.05,0-.07v-1.8c0-.82.13-1.64.4-2.42.49-1.46,1.58-2.63,3-3.22.76-.32,1.58-.47,2.41-.46h.68c.55-.05,1.03.36,1.08.91,0,.05,0,.1,0,.16v.9c.02.29-.09.58-.29.79-.21.2-.5.3-.79.29h-.54c-.76-.05-1.5.25-2,.82-.47.65-.7,1.43-.66,2.23v1.8c-.02.18.1.34.28.36.02,0,.05,0,.07,0h2.88c.29-.02.58.08.79.28.2.21.3.5.29.79v.9c.02.29-.09.58-.29.79-.21.2-.5.3-.79.29h-2.88c-.18-.02-.33.11-.35.29,0,.02,0,.05,0,.07v11.67c.08.55-.3,1.05-.85,1.13-.09.01-.19.01-.28,0h-1.08Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m59.4,38.84c-.29.02-.58-.09-.79-.29-.2-.21-.3-.5-.29-.79v-9.21c-.07-1.56.47-3.1,1.51-4.27,1.09-1.14,2.63-1.74,4.2-1.65h1.29c.29-.02.58.08.79.28.2.21.3.5.29.79v.9c.05.55-.36,1.03-.91,1.08-.06,0-.11,0-.17,0h-1.07c-.76-.05-1.5.26-2,.84-.47.64-.71,1.42-.67,2.21v9c.02.29-.08.58-.29.79-.21.2-.5.31-.79.29l-1.1.03Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m78.96,39.14c-1.13,0-2.25-.22-3.29-.66-2.02-.86-3.63-2.47-4.49-4.49-.88-2.1-.88-4.47,0-6.57.86-2.02,2.47-3.63,4.49-4.49,2.1-.88,4.47-.88,6.57,0,2.02.86,3.63,2.47,4.49,4.49.88,2.1.88,4.47,0,6.57-.86,2.02-2.47,3.63-4.49,4.49-1.04.44-2.15.67-3.28.66Zm0-3c.71,0,1.41-.14,2.06-.43.62-.28,1.18-.67,1.65-1.15.47-.49.85-1.07,1.1-1.7.26-.67.39-1.38.39-2.1,0-.72-.13-1.43-.39-2.1-.25-.64-.63-1.22-1.1-1.71-.47-.48-1.03-.87-1.65-1.15-1.32-.57-2.81-.57-4.13,0-.62.28-1.18.67-1.65,1.15-.47.49-.85,1.07-1.1,1.71-.26.67-.4,1.38-.39,2.1,0,.72.13,1.43.39,2.1.25.63.63,1.21,1.1,1.7.47.48,1.03.87,1.65,1.15.65.28,1.36.41,2.07.38v.05Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m115.4,22.91c-.21-.2-.5-.3-.79-.29h-1.08c-.55-.07-1.05.31-1.12.86,0,.07-.01.15,0,.22v9.34c0,.38-.06.75-.18,1.11-.11.36-.3.7-.54,1-.25.3-.56.54-.91.7-.86.36-1.83.36-2.69,0-.35-.16-.67-.4-.92-.7-.24-.29-.42-.63-.52-1-.11-.36-.16-.73-.16-1.11v-9.34c.02-.29-.08-.58-.29-.79-.21-.2-.5-.31-.79-.29h-1c-.55-.04-1.03.37-1.07.92,0,.05,0,.1,0,.16v9.34c0,.38-.07.75-.18,1.11-.11.36-.3.7-.54,1-.25.3-.57.54-.92.7-.41.19-.86.28-1.31.27-.46,0-.91-.08-1.33-.27-.36-.16-.68-.4-.93-.7-.24-.3-.43-.64-.54-1-.12-.36-.18-.73-.18-1.11v-9.58c.07-1.56-.47-3.09-1.5-4.27-1.09-1.14-2.63-1.75-4.21-1.66h-1.34c-.76.05-1.5-.26-2-.84-.09-.12-.18-.25-.25-.38l-.06-.12c-.21-.39-.47-.75-.77-1.08-.53-.58-1.2-1.02-1.95-1.27-.74-.27-1.53-.4-2.32-.39h-3c-.29-.01-.58.09-.79.29-.2.21-.3.5-.28.79v.9c-.02.29.09.57.28.79.21.2.5.3.79.28h2.76c.76-.05,1.51.26,2,.85.11.13.21.28.29.44h0c.21.41.47.78.78,1.12.46.51,1.02.91,1.65,1.18.81.33,1.68.5,2.56.48h1.36c.76-.05,1.5.26,2,.84.46.64.7,1.42.66,2.21v9.64c0,.08,0,.16,0,.24.03.67.18,1.32.43,1.94.28.73.71,1.39,1.26,1.94.42.41.91.75,1.44,1h0l.47.22c.81.32,1.68.47,2.55.46.84.02,1.67-.15,2.43-.5.64-.29,1.23-.67,1.77-1.12.17-.19.46-.21.65-.04.01.01.03.03.04.04.5.49,1.09.89,1.74,1.16.79.32,1.64.48,2.49.46.87.01,1.74-.14,2.56-.46.73-.29,1.39-.73,1.95-1.28.55-.55.98-1.21,1.26-1.94.3-.77.45-1.59.45-2.42v-9.26c.05-.27,0-.56-.15-.79Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m132,35.27c.2.18.31.44.3.71-.01.28-.12.55-.3.76-.59.69-1.31,1.25-2.12,1.65-1.03.52-2.18.78-3.34.75-.93.01-1.85-.15-2.71-.48-.78-.3-1.48-.76-2.07-1.35-.57-.57-1.02-1.25-1.32-2-.32-.77-.48-1.6-.47-2.44v-4.25c0-.84.14-1.67.41-2.46.27-.74.68-1.42,1.22-2,.57-.58,1.25-1.05,2-1.36.85-.35,1.76-.52,2.67-.5.92-.02,1.84.15,2.7.5.75.32,1.43.78,2,1.36.56.57,1.01,1.25,1.3,2,.3.79.45,1.62.45,2.46v2.16c.03.55-.38,1.03-.93,1.06-.05,0-.1,0-.15,0h-8.08c-.18-.02-.34.1-.36.27,0,.03,0,.06,0,.09v.64c-.03.84.26,1.66.81,2.3.66.67,1.59,1.01,2.53.93.74.04,1.47-.12,2.12-.48.42-.26.8-.57,1.15-.92.2-.23.48-.37.79-.38.27.02.53.15.72.35l.68.63Zm-2.52-6.65c.02-.84-.24-1.66-.75-2.33-.62-.71-1.54-1.08-2.48-1-.91-.09-1.8.29-2.37,1-.46.69-.7,1.5-.68,2.33v.22c-.02.18.1.34.27.36.03,0,.06,0,.09,0h5.57c.24,0,.35-.12.35-.36v-.22Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m147.27,47.04c-.55.04-1.03-.37-1.07-.92,0-.05,0-.1,0-.15v-22.27c-.02-.29.09-.57.28-.79.21-.2.5-.3.79-.28h5.93c.88-.01,1.75.14,2.57.46.75.29,1.43.72,2,1.28.56.55.99,1.21,1.28,1.94.3.77.44,1.59.44,2.42v4c0,.83-.15,1.65-.46,2.42-.29.73-.72,1.39-1.28,1.94-.55.55-1.21.99-1.94,1.28-.78.32-1.62.48-2.46.47h-3.55c-.24,0-.36.11-.36.35v6.83c.01.29-.09.58-.29.79-.21.2-.5.3-.79.28l-1.09-.05Zm9-18.31c.03-.83-.3-1.64-.9-2.21-.58-.56-1.35-.86-2.15-.84h-3.41c-.18-.02-.34.1-.36.27,0,.03,0,.06,0,.09v9.33c-.02.18.1.34.27.36.03,0,.06,0,.09,0h3.41c1.59.06,2.94-1.18,3-2.78,0-.07,0-.15,0-.22l.05-4Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m168.31,38.84c-1.24.12-2.47-.34-3.32-1.26-.72-.98-1.08-2.19-1-3.41V15.44c-.01-.29.09-.58.29-.79.21-.2.5-.3.79-.28h1.08c.29-.02.58.08.79.28.2.21.3.5.29.79v19c-.02.33.1.66.32.91.25.24.59.36.93.34h.36c.29-.02.58.09.79.29.2.21.3.5.29.79v.9c.01.29-.09.58-.29.79-.21.2-.5.31-.79.29l-.53.09Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m140.99,37.37c0,.98-.79,1.78-1.77,1.79-.98,0-1.78-.79-1.79-1.77,0-.98.79-1.78,1.77-1.79,0,0,0,0,0,0,.98,0,1.77.79,1.78,1.77Z"
  }));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Cyfrowe Button — the storefront's single button primitive.
 * Square corners, borders rendered as inset box-shadow (so hover thickening
 * never shifts layout), 200ms ease-in transitions. Solid fills: primary = red,
 * secondary = turquoise, tertiary = yellow. Outline + neutral variants too.
 */
function Button({
  children,
  variant = 'primary',
  size = 'medium',
  fluid = false,
  circle = false,
  disabled = false,
  loading = false,
  iconOnly = false,
  iconLeft = null,
  iconRight = null,
  as = 'button',
  className = '',
  style = {},
  ...rest
}) {
  const SIZES = {
    xsmall: {
      h: 30,
      pad: '0 1em',
      fs: 13,
      fw: 400
    },
    small: {
      h: 36,
      pad: '0 1em',
      fs: 15,
      fw: 400
    },
    medium: {
      h: 42,
      pad: '0 1.5em',
      fs: 15,
      fw: 700
    },
    large: {
      h: 48,
      pad: '0 1.5em',
      fs: 18,
      fw: 700
    },
    xlarge: {
      h: 54,
      pad: '0 1.5em',
      fs: 20,
      fw: 700
    }
  };
  const s = SIZES[size] || SIZES.medium;
  const VARIANTS = {
    primary: {
      bg: 'var(--color-button-primary)',
      color: 'var(--color-button-primary-text)',
      hoverBg: 'var(--color-button-primary-hover)',
      border: 'transparent'
    },
    secondary: {
      bg: 'var(--color-button-secondary)',
      color: 'var(--color-button-secondary-text)',
      hoverBg: 'var(--color-button-secondary-hover)',
      border: 'transparent'
    },
    'secondary-dark': {
      bg: 'var(--color-secondary-650)',
      color: 'var(--color-button-secondary-text)',
      hoverBg: 'var(--color-secondary-550)',
      border: 'transparent'
    },
    tertiary: {
      bg: 'var(--color-button-tertiary)',
      color: 'var(--color-button-tertiary-text)',
      hoverBg: 'var(--color-button-tertiary-hover)',
      border: 'transparent'
    },
    'neutral-50': {
      bg: 'var(--color-neutral-50)',
      color: 'var(--color-neutral-secondary)',
      hoverBg: 'var(--color-neutral-40)',
      border: 'transparent'
    },
    'border-primary': {
      bg: 'transparent',
      color: 'var(--color-button-primary)',
      hoverBg: 'transparent',
      border: 'var(--color-button-primary)'
    },
    'border-neutral': {
      bg: 'transparent',
      color: 'var(--color-text)',
      hoverBg: 'var(--color-neutral-50)',
      border: 'var(--color-neutral-200)'
    },
    'border-secondary': {
      bg: 'transparent',
      color: 'var(--color-neutral-secondary)',
      hoverBg: 'var(--color-neutral-50)',
      border: 'var(--color-neutral-secondary)'
    }
  };
  const v = VARIANTS[variant] || VARIANTS.primary;
  const [hover, setHover] = React.useState(false);
  const isDisabled = disabled || loading;
  const active = hover && !isDisabled;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5em',
    boxSizing: 'border-box',
    height: circle || iconOnly ? s.h : s.h,
    width: fluid ? '100%' : circle || iconOnly ? s.h : 'auto',
    padding: iconOnly ? 0 : s.pad,
    border: 'none',
    fontFamily: 'var(--font-sans)',
    fontSize: s.fs,
    lineHeight: '1em',
    fontWeight: s.fw,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    borderRadius: circle ? '50%' : 0,
    cursor: isDisabled ? 'default' : 'pointer',
    pointerEvents: isDisabled ? 'none' : 'auto',
    color: isDisabled ? 'var(--color-button-disabled-text)' : v.color,
    background: isDisabled ? variant.startsWith('border') ? 'transparent' : 'var(--color-button-disabled)' : active ? v.hoverBg : v.bg,
    boxShadow: isDisabled ? `inset 0 0 0 1px ${variant.startsWith('border') ? 'var(--color-neutral-200)' : 'transparent'}` : `inset 0 0 0 ${active ? 2 : 1}px ${v.border}`,
    transition: 'background var(--transition), color var(--transition), box-shadow var(--transition)',
    position: 'relative',
    ...style
  };
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: className,
    style: base,
    disabled: Tag === 'button' ? isDisabled : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), loading ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: '1.1em',
      height: '1.1em',
      border: '2px solid currentColor',
      borderTopColor: 'transparent',
      borderRadius: '50%',
      animation: 'cf-spin 0.7s linear infinite'
    }
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, iconLeft && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      fontSize: '1.1em'
    }
  }, iconLeft), !iconOnly && children, iconOnly && children, iconRight && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      fontSize: '1.1em'
    }
  }, iconRight)), /*#__PURE__*/React.createElement("style", null, `@keyframes cf-spin{to{transform:rotate(360deg)}}`));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/commerce/Price.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  small: 20,
  medium: 22,
  large: 24,
  xlarge: 28,
  xxlarge: 36
};
function formatPL(value) {
  const fixed = Math.abs(value).toFixed(2);
  const [intPart, dec] = fixed.split('.');
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  return {
    grouped,
    dec,
    neg: value < 0
  };
}

/**
 * Cyfrowe price. Renders the Polish złoty format with the integer large and
 * the grosze + "zł" set small and stacked in the corner (the .price-split
 * treatment). `promotion` paints it red.
 */
function Price({
  amount,
  currency = 'zł',
  size = 'large',
  promotion = false,
  style = {},
  ...rest
}) {
  const fs = SIZES[size] || SIZES.large;
  const {
    grouped,
    dec,
    neg
  } = formatPL(amount);
  const color = promotion ? 'var(--color-promotion)' : 'var(--color-price)';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-grid',
      gridTemplateColumns: 'auto auto',
      gridTemplateRows: '1fr 1fr',
      gap: '0 .11em',
      lineHeight: 1,
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: fs,
      color,
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      gridColumn: '1 / 2',
      gridRow: '1 / 3',
      display: 'flex',
      alignItems: 'center',
      lineHeight: 1
    }
  }, neg ? '-' : '', grouped), /*#__PURE__*/React.createElement("span", {
    style: {
      gridColumn: '2 / 3',
      gridRow: '1 / 2',
      alignSelf: 'start',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      fontSize: '0.5em',
      lineHeight: '1em',
      transform: 'translateY(0.15em)'
    }
  }, dec), /*#__PURE__*/React.createElement("span", {
    style: {
      gridColumn: '2 / 3',
      gridRow: '2 / 3',
      alignSelf: 'end',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'flex-end',
      fontSize: '0.43em',
      lineHeight: '1em',
      transform: 'translateY(-0.025em)'
    }
  }, currency));
}

/**
 * Struck-through reference / "was" price. Pair beside a promotional Price.
 */
function PriceOld({
  amount,
  currency = 'zł',
  size = 'medium',
  style = {},
  ...rest
}) {
  const fs = {
    xsmall: 13,
    small: 15,
    medium: 15
  }[size] || 15;
  const {
    grouped,
    dec
  } = formatPL(amount);
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-block',
      textDecoration: 'line-through',
      lineHeight: '1em',
      whiteSpace: 'nowrap',
      color: 'var(--color-neutral-400)',
      fontSize: fs,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), grouped, ",", dec, "\xA0", currency);
}

/**
 * Discount pill — bold white text on red, fully rounded. Shows the saved
 * amount or percentage (e.g. "-1 200 zł", "-20%").
 */
function PriceDiscount({
  children,
  size = 'medium',
  style = {},
  ...rest
}) {
  const fs = {
    small: 12,
    medium: 13,
    large: 15
  }[size] || 13;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '0.1em 0.4em',
      borderRadius: 'var(--radius-pill)',
      fontSize: fs,
      lineHeight: '1em',
      fontWeight: 700,
      color: 'var(--color-neutral-primary)',
      background: 'var(--color-promotion)',
      whiteSpace: 'nowrap',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Price, PriceOld, PriceDiscount });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/Price.jsx", error: String((e && e.message) || e) }); }

// components/commerce/PromotionLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const VARIANTS = {
  sale: {
    bg: 'var(--color-sale)',
    label: 'Wyprzedaż'
  },
  new: {
    bg: 'var(--color-new)',
    label: 'Nowość'
  },
  recommended: {
    bg: 'var(--color-recommend)',
    label: 'Polecamy'
  },
  promotion: {
    bg: 'var(--color-promotion-bg)',
    label: 'Promocja'
  }
};

/**
 * Merchandising pill — the rounded label that flags products as on sale, new
 * or recommended. Bold, fully rounded, black text on a pastel fill.
 */
function PromotionLabel({
  children,
  variant = 'sale',
  size = 'medium',
  style = {},
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.sale;
  const sz = {
    small: {
      pad: '0.4em 0.7em',
      fs: 13
    },
    medium: {
      pad: '6px 10px',
      fs: 15
    },
    listing: {
      pad: '6px 10px',
      fs: 15
    }
  }[size] || {
    pad: '6px 10px',
    fs: 15
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      flexShrink: 0,
      padding: sz.pad,
      fontSize: sz.fs,
      lineHeight: 1.2,
      borderRadius: 'var(--radius-pill)',
      fontWeight: 700,
      userSelect: 'none',
      color: 'var(--color-neutral-secondary)',
      background: v.bg,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), children || v.label);
}
Object.assign(__ds_scope, { PromotionLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/PromotionLabel.jsx", error: String((e && e.message) || e) }); }

// components/commerce/Rating.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Star({
  fill,
  size
}) {
  // Single-path star; `fill` 0..1 controls partial fill via a clip.
  const id = React.useId();
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("clipPath", {
    id: id
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "0",
    width: 24 * fill,
    height: "24"
  }))), /*#__PURE__*/React.createElement("path", {
    d: "M12 2l2.9 6.26 6.6.86-4.9 4.48 1.3 6.74L12 17.9 6.1 20.34l1.3-6.74L2.5 9.12l6.6-.86z",
    fill: "var(--color-neutral-200)"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2l2.9 6.26 6.6.86-4.9 4.48 1.3 6.74L12 17.9 6.1 20.34l1.3-6.74L2.5 9.12l6.6-.86z",
    fill: "var(--color-rating)",
    clipPath: `url(#${id})`
  }));
}

/**
 * Star rating — five yellow stars (supports fractional fill) with an optional
 * numeric value and review count beside them. Cyfrowe rates on a 5-star scale.
 */
function Rating({
  value = 0,
  count = null,
  size = 16,
  showValue = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 2
    }
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement(Star, {
    key: i,
    size: size,
    fill: Math.max(0, Math.min(1, value - i))
  }))), showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--color-title)'
    }
  }, value.toFixed(1)), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--color-neutral-540)'
    }
  }, "(", count, ")"));
}
Object.assign(__ds_scope, { Rating });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/Rating.jsx", error: String((e && e.message) || e) }); }

// components/commerce/ProductCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Cyfrowe product card (grid box variant). White square card: optional badge
 * strip, product photo, name, rating, promotion labels, price block (old +
 * current) and an add-to-cart action. Composes Price / PromotionLabel /
 * Rating / Button — don't re-implement those inside a screen.
 */
function ProductCard({
  name,
  image,
  price,
  oldPrice = null,
  currency = 'zł',
  rating = null,
  reviews = null,
  labels = [],
  availability = 'available',
  realization = 'Wysyłka w 24h',
  onAddToCart,
  href = '#',
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const AVAIL = {
    available: {
      color: 'var(--color-available-text)',
      dot: 'var(--color-available)',
      label: 'Dostępny'
    },
    to_order: {
      color: 'var(--color-secondary-650)',
      dot: 'var(--color-to-order)',
      label: 'Na zamówienie'
    },
    unavailable: {
      color: 'var(--color-neutral-540)',
      dot: 'var(--color-unavailable)',
      label: 'Niedostępny'
    }
  }[availability] || {};
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--color-neutral-primary)',
      boxShadow: hover ? 'var(--shadow-card)' : 'inset 0 0 0 1px var(--color-neutral-100)',
      transition: 'box-shadow var(--transition)',
      padding: 18,
      fontFamily: 'var(--font-sans)',
      height: '100%',
      boxSizing: 'border-box',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, labels.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      display: 'flex',
      gap: 5,
      zIndex: 1
    }
  }, labels.map((l, i) => /*#__PURE__*/React.createElement(__ds_scope.PromotionLabel, {
    key: i,
    variant: l.variant || 'sale',
    size: "small"
  }, l.label))), /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: 200,
      padding: 8
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: name,
    style: {
      maxWidth: '100%',
      maxHeight: '100%',
      objectFit: 'contain',
      transition: 'transform var(--transition)',
      transform: hover ? 'scale(1.04)' : 'none'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: '70%',
      height: '70%',
      background: 'var(--color-neutral-50)'
    }
  }))), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: '8px 0 0',
      fontSize: 15,
      fontWeight: 700,
      lineHeight: '1.2em',
      color: 'var(--color-title)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      color: 'inherit',
      textDecoration: 'none'
    }
  }, name)), rating != null && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Rating, {
    value: rating,
    count: reviews,
    size: 14
  })), AVAIL.label && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 8,
      fontSize: 13,
      color: AVAIL.color
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: AVAIL.dot
    }
  }), realization || AVAIL.label), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 12,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, oldPrice != null && /*#__PURE__*/React.createElement(__ds_scope.PriceOld, {
    amount: oldPrice,
    currency: currency,
    size: "small"
  }), /*#__PURE__*/React.createElement(__ds_scope.Price, {
    amount: price,
    currency: currency,
    size: "xlarge",
    promotion: oldPrice != null
  })), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "medium",
    iconOnly: true,
    "aria-label": "Dodaj do koszyka",
    onClick: onAddToCart
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-cart-shopping"
  }))));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const VARIANTS = {
  info: {
    bg: 'var(--color-info-bg)',
    icon: 'fa-circle-info',
    accent: 'var(--color-secondary-650)'
  },
  positive: {
    bg: 'var(--color-positive-bg)',
    icon: 'fa-circle-check',
    accent: 'var(--color-positive)'
  },
  warning: {
    bg: 'var(--color-warning-bg)',
    icon: 'fa-triangle-exclamation',
    accent: 'var(--color-neutral-800)'
  },
  error: {
    bg: 'var(--color-error-bg)',
    icon: 'fa-circle-exclamation',
    accent: 'var(--color-error)'
  }
};

/**
 * Cyfrowe alert / flash message. Square, full-width, pastel tinted background
 * keyed to the message type, with a leading Font Awesome icon and optional
 * dismiss. Used for cart/checkout flashes and inline notices.
 */
function Alert({
  children,
  variant = 'info',
  icon,
  dismissible = false,
  onDismiss,
  style = {},
  ...rest
}) {
  const [open, setOpen] = React.useState(true);
  const v = VARIANTS[variant] || VARIANTS.info;
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "alert",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      padding: '14px 15px',
      background: v.bg,
      color: 'var(--color-title)',
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      lineHeight: '1.4em',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("i", {
    className: `fa-solid ${icon || v.icon}`,
    style: {
      color: v.accent,
      fontSize: 18,
      lineHeight: '1.4em',
      marginTop: 1
    },
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, children), dismissible && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Zamknij",
    onClick: () => {
      setOpen(false);
      onDismiss && onDismiss();
    },
    style: {
      color: 'var(--color-neutral-680)',
      fontSize: 18,
      lineHeight: 1,
      padding: 2
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-regular fa-xmark",
    "aria-hidden": "true"
  })));
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Spinner.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Loading spinner — a thin rotating ring in the brand red (override via
 * `color`). Used inside loading buttons and for async content.
 */
function Spinner({
  size = 24,
  color = 'var(--color-primary)',
  thickness = 2,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "status",
    "aria-label": "\u0141adowanie",
    style: {
      display: 'inline-block',
      width: size,
      height: size,
      border: `${thickness}px solid color-mix(in srgb, ${color} 25%, transparent)`,
      borderTopColor: color,
      borderRadius: '50%',
      animation: 'cf-spinner 0.7s linear infinite',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("style", null, `@keyframes cf-spinner{to{transform:rotate(360deg)}}`));
}
Object.assign(__ds_scope, { Spinner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Spinner.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Cyfrowe tooltip — dark (neutral-800) box with a small diamond pointer that
 * appears on hover. Wrap any trigger; set `placement` and `content`.
 */
function Tooltip({
  children,
  content,
  placement = 'top',
  width,
  style = {},
  ...rest
}) {
  const [show, setShow] = React.useState(false);
  const pos = {
    top: {
      bottom: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      marginBottom: 10
    },
    bottom: {
      top: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      marginTop: 10
    },
    left: {
      top: '50%',
      right: '100%',
      transform: 'translateY(-50%)',
      marginRight: 10
    },
    right: {
      top: '50%',
      left: '100%',
      transform: 'translateY(-50%)',
      marginLeft: 10
    }
  }[placement];
  const arrow = {
    top: {
      bottom: -4,
      left: '50%',
      transform: 'translateX(-50%) rotate(45deg)'
    },
    bottom: {
      top: -4,
      left: '50%',
      transform: 'translateX(-50%) rotate(45deg)'
    },
    left: {
      right: -4,
      top: '50%',
      transform: 'translateY(-50%) rotate(45deg)'
    },
    right: {
      left: -4,
      top: '50%',
      transform: 'translateY(-50%) rotate(45deg)'
    }
  }[placement];
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      position: 'relative',
      display: 'inline-block',
      ...style
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false)
  }, rest), children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      zIndex: 20,
      padding: 12,
      width: width || 'max-content',
      maxWidth: 260,
      whiteSpace: width ? 'normal' : 'nowrap',
      fontSize: 12,
      lineHeight: '1.4em',
      fontFamily: 'var(--font-sans)',
      color: 'var(--color-neutral-primary)',
      background: 'var(--color-neutral-800)',
      opacity: show ? 1 : 0,
      visibility: show ? 'visible' : 'hidden',
      transition: 'opacity var(--transition)',
      pointerEvents: 'none',
      ...pos
    }
  }, content, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      width: 10,
      height: 10,
      background: 'var(--color-neutral-800)',
      ...arrow
    }
  })));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ACCENTS = {
  default: 'var(--color-neutral-680)',
  green: 'var(--color-quaternary)',
  turquoise: 'var(--color-secondary)'
};

/**
 * Cyfrowe checkbox — square 18px box, 1px control border, accent fill on check.
 * Three accent colours (default grey, green, turquoise). Renders an inline
 * label when `children` is supplied.
 */
function Checkbox({
  checked,
  defaultChecked = false,
  onChange,
  color = 'default',
  disabled = false,
  children,
  id,
  style = {},
  ...rest
}) {
  const reactId = React.useId();
  const inputId = id || reactId;
  const [inner, setInner] = React.useState(defaultChecked);
  const isChecked = checked !== undefined ? checked : inner;
  const accent = ACCENTS[color] || ACCENTS.default;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 9,
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--color-text)',
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      userSelect: 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: "checkbox",
    checked: isChecked,
    disabled: disabled,
    onChange: e => {
      if (checked === undefined) setInner(e.target.checked);
      onChange && onChange(e);
    },
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      flexShrink: 0,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 18,
      height: 18,
      boxSizing: 'border-box',
      border: `1px solid ${isChecked ? accent : 'var(--color-control-basic)'}`,
      background: isChecked ? accent : 'var(--color-neutral-primary)',
      transition: 'background var(--transition), border-color var(--transition)'
    }
  }, isChecked && /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 16 16",
    width: "11",
    height: "11",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 8.5l3.5 3.5L14 3.5",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), children && /*#__PURE__*/React.createElement("span", null, children));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/CheckboxListItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Selectable list row with an embedded checkbox — the bordered option tiles
 * used for filters and multi-select lists. Selected state thickens the border
 * to the accent colour. Optional leading media (icon/logo) and trailing slot.
 */
function CheckboxListItem({
  checked,
  defaultChecked = false,
  onChange,
  color = 'default',
  disabled = false,
  title,
  description,
  media = null,
  trailing = null,
  style = {},
  ...rest
}) {
  const [inner, setInner] = React.useState(defaultChecked);
  const isChecked = checked !== undefined ? checked : inner;
  const accent = {
    default: 'var(--color-neutral-680)',
    green: 'var(--color-quaternary)',
    turquoise: 'var(--color-secondary)'
  }[color];
  function toggle(e) {
    if (checked === undefined) setInner(v => !v);
    onChange && onChange(e);
  }
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '14px 15px',
      border: `${isChecked ? 2 : 1}px solid ${isChecked ? accent : 'var(--color-neutral-200)'}`,
      background: 'var(--color-neutral-primary)',
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)',
      transition: 'border-color var(--transition)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Checkbox, {
    checked: isChecked,
    color: color,
    disabled: disabled,
    onChange: toggle
  }), media && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      maxHeight: 28
    }
  }, media), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--color-title)'
    }
  }, title), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--color-neutral-540)'
    }
  }, description)), trailing && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontWeight: 700
    }
  }, trailing));
}
Object.assign(__ds_scope, { CheckboxListItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/CheckboxListItem.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ACCENTS = {
  default: 'var(--color-neutral-680)',
  green: 'var(--color-quaternary)',
  turquoise: 'var(--color-secondary)'
};

/**
 * Cyfrowe radio — 18px circle, accent dot on selection. Same three accent
 * colours as Checkbox. Use `name` to group radios; renders an inline label
 * when `children` is supplied.
 */
function Radio({
  checked,
  defaultChecked = false,
  onChange,
  name,
  value,
  color = 'default',
  disabled = false,
  children,
  id,
  style = {},
  ...rest
}) {
  const reactId = React.useId();
  const inputId = id || reactId;
  const [inner, setInner] = React.useState(defaultChecked);
  const isChecked = checked !== undefined ? checked : inner;
  const accent = ACCENTS[color] || ACCENTS.default;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 9,
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--color-text)',
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      userSelect: 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: "radio",
    name: name,
    value: value,
    checked: isChecked,
    disabled: disabled,
    onChange: e => {
      if (checked === undefined) setInner(e.target.checked);
      onChange && onChange(e);
    },
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      flexShrink: 0,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 18,
      height: 18,
      boxSizing: 'border-box',
      borderRadius: '50%',
      border: `1px solid ${isChecked ? accent : 'var(--color-control-basic)'}`,
      background: 'var(--color-neutral-primary)',
      transition: 'border-color var(--transition)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: accent,
      transform: isChecked ? 'scale(1)' : 'scale(0)',
      transition: 'transform var(--transition)'
    }
  })), children && /*#__PURE__*/React.createElement("span", null, children));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/RadioListItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Selectable list row with an embedded radio — the bordered option tiles used
 * for single-choice lists like delivery and payment methods. Selected state
 * thickens the border to the accent colour. Optional leading media + trailing.
 */
function RadioListItem({
  checked,
  defaultChecked = false,
  onChange,
  name,
  value,
  color = 'turquoise',
  disabled = false,
  title,
  description,
  media = null,
  trailing = null,
  style = {},
  ...rest
}) {
  const [inner, setInner] = React.useState(defaultChecked);
  const isChecked = checked !== undefined ? checked : inner;
  const accent = {
    default: 'var(--color-neutral-680)',
    green: 'var(--color-quaternary)',
    turquoise: 'var(--color-secondary)'
  }[color];
  function pick(e) {
    if (checked === undefined) setInner(true);
    onChange && onChange(e);
  }
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '14px 15px',
      border: `${isChecked ? 2 : 1}px solid ${isChecked ? accent : 'var(--color-neutral-200)'}`,
      background: 'var(--color-neutral-primary)',
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)',
      transition: 'border-color var(--transition)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Radio, {
    checked: isChecked,
    name: name,
    value: value,
    color: color,
    disabled: disabled,
    onChange: pick
  }), media && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      maxHeight: 28
    }
  }, media), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--color-title)'
    }
  }, title), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--color-neutral-540)'
    }
  }, description)), trailing && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontWeight: 700
    }
  }, trailing));
}
Object.assign(__ds_scope, { RadioListItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/RadioListItem.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Cyfrowe select. Matches the text-field shell (square outline, floating
 * label) with a custom dropdown panel: hairline shadow, hover/selected rows.
 * Pass `options` as strings or {value,label} objects.
 */
function Select({
  label,
  options = [],
  value,
  defaultValue = '',
  onChange,
  required = false,
  disabled = false,
  invalid = false,
  feedback = '',
  id,
  style = {},
  ...rest
}) {
  const reactId = React.useId();
  const inputId = id || reactId;
  const [open, setOpen] = React.useState(false);
  const [innerVal, setInnerVal] = React.useState(defaultValue);
  const val = value !== undefined ? value : innerVal;
  const ref = React.useRef(null);
  const opts = options.map(o => typeof o === 'string' ? {
    value: o,
    label: o
  } : o);
  const selected = opts.find(o => o.value === val);
  const lifted = open || val !== undefined && val !== '' && val != null;
  React.useEffect(() => {
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);
  const borderColor = invalid ? 'var(--color-error)' : open ? 'var(--color-text)' : 'var(--color-control-basic)';
  function pick(o) {
    if (value === undefined) setInnerVal(o.value);
    onChange && onChange(o.value, o);
    setOpen(false);
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      opacity: disabled ? 0.5 : 1,
      pointerEvents: disabled ? 'none' : 'auto',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    type: "button",
    id: inputId,
    onClick: () => setOpen(v => !v),
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 9,
      width: '100%',
      minHeight: 49,
      padding: '0 15px',
      outline: `${open ? 2 : 1}px solid ${borderColor}`,
      outlineOffset: open ? -2 : -1,
      border: 0,
      borderRadius: 0,
      background: 'var(--color-neutral-primary)',
      color: selected ? 'var(--color-text)' : 'var(--color-neutral-300)',
      fontFamily: 'inherit',
      fontSize: 15,
      textAlign: 'left',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", null, selected ? selected.label : ''), /*#__PURE__*/React.createElement("span", {
    style: {
      transition: 'transform var(--transition)',
      transform: open ? 'rotate(180deg)' : 'none',
      fontSize: 13,
      color: 'var(--color-neutral-500)'
    }
  }, "\u25BE")), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: lifted ? 10 : 15,
      top: lifted ? -7 : 17,
      fontSize: lifted ? 13 : 15,
      padding: lifted ? '0 5px' : 0,
      background: 'var(--color-neutral-primary)',
      color: invalid ? 'var(--color-error)' : 'var(--color-neutral-540)',
      pointerEvents: 'none',
      userSelect: 'none',
      transition: 'all var(--transition)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700
    }
  }, " *")), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      zIndex: 10,
      top: 'calc(100% + 1px)',
      left: 0,
      width: '100%',
      maxHeight: 280,
      overflowY: 'auto',
      background: 'var(--color-neutral-primary)',
      boxShadow: 'var(--shadow-dropdown)'
    }
  }, opts.map(o => {
    const isSel = o.value === val;
    return /*#__PURE__*/React.createElement("div", {
      key: o.value,
      onClick: () => pick(o),
      onMouseEnter: e => e.currentTarget.style.background = 'var(--color-neutral-50)',
      onMouseLeave: e => e.currentTarget.style.background = isSel ? 'var(--color-neutral-100)' : 'transparent',
      style: {
        padding: '15px',
        cursor: 'pointer',
        fontWeight: isSel ? 700 : 400,
        background: isSel ? 'var(--color-neutral-100)' : 'transparent',
        color: 'var(--color-text)'
      }
    }, o.label);
  })), invalid && feedback && /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 6,
      fontSize: 13,
      color: 'var(--color-error)'
    }
  }, feedback));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Cyfrowe text field. 1px outline (offset inward), square corners, floating
 * label that lifts into the border on focus/fill. Focus thickens the outline
 * to 2px in --color-text; invalid switches outline + label to red. Optional
 * leading icon and a trailing slot (e.g. password visibility toggle).
 */
function TextField({
  label,
  value,
  defaultValue,
  onChange,
  type = 'text',
  required = false,
  disabled = false,
  invalid = false,
  feedback = '',
  iconLeft = null,
  trailing = null,
  placeholder = ' ',
  id,
  style = {},
  ...rest
}) {
  const reactId = React.useId();
  const inputId = id || reactId;
  const [focused, setFocused] = React.useState(false);
  const [innerVal, setInnerVal] = React.useState(defaultValue || '');
  const val = value !== undefined ? value : innerVal;
  const filled = val !== undefined && val !== null && String(val).length > 0;
  const lifted = focused || filled;
  const borderColor = invalid ? 'var(--color-error)' : focused ? 'var(--color-text)' : 'var(--color-control-basic)';
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      lineHeight: '1em',
      cursor: disabled ? 'auto' : 'text',
      opacity: disabled ? 0.4 : 1,
      pointerEvents: disabled ? 'none' : 'auto',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      width: '100%',
      minHeight: 49,
      padding: '0 15px',
      outline: `${focused ? 2 : 1}px solid ${borderColor}`,
      outlineOffset: focused ? -2 : -1,
      color: 'var(--color-text)',
      background: 'var(--color-neutral-primary)'
    }
  }, iconLeft && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      fontSize: 18,
      color: 'var(--color-neutral-500)'
    }
  }, iconLeft), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    value: value !== undefined ? value : undefined,
    defaultValue: value === undefined ? defaultValue : undefined,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    onChange: e => {
      if (value === undefined) setInnerVal(e.target.value);
      onChange && onChange(e);
    },
    style: {
      flex: '1 1 100%',
      width: '100%',
      height: 49,
      padding: 0,
      border: 0,
      borderRadius: 0,
      outline: 0,
      background: 'transparent',
      color: 'var(--color-text)',
      fontFamily: 'inherit',
      fontSize: 15
    }
  }, rest)), trailing && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      fontSize: 18,
      color: 'var(--color-neutral-500)'
    }
  }, trailing)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: lifted ? 10 : iconLeft ? 42 : 15,
      top: lifted ? -7 : 17,
      fontSize: lifted ? 13 : 15,
      padding: lifted ? '0 5px' : 0,
      background: 'var(--color-neutral-primary)',
      color: invalid ? 'var(--color-error)' : 'var(--color-neutral-540)',
      pointerEvents: 'none',
      userSelect: 'none',
      transition: 'all var(--transition)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700
    }
  }, " *")), invalid && feedback && /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 6,
      fontSize: 13,
      color: 'var(--color-error)'
    }
  }, feedback));
}
Object.assign(__ds_scope, { TextField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextField.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Cyfrowe multiline textarea — same outline + floating-label treatment as
 * TextField, sized for free text (messages, reviews, RFQ notes).
 */
function Textarea({
  label,
  value,
  defaultValue,
  onChange,
  rows = 4,
  required = false,
  disabled = false,
  invalid = false,
  feedback = '',
  placeholder = ' ',
  id,
  style = {},
  ...rest
}) {
  const reactId = React.useId();
  const inputId = id || reactId;
  const [focused, setFocused] = React.useState(false);
  const [innerVal, setInnerVal] = React.useState(defaultValue || '');
  const val = value !== undefined ? value : innerVal;
  const filled = val !== undefined && val !== null && String(val).length > 0;
  const lifted = focused || filled;
  const borderColor = invalid ? 'var(--color-error)' : focused ? 'var(--color-text)' : 'var(--color-control-basic)';
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      cursor: disabled ? 'auto' : 'text',
      opacity: disabled ? 0.4 : 1,
      pointerEvents: disabled ? 'none' : 'auto',
      ...style
    }
  }, /*#__PURE__*/React.createElement("textarea", _extends({
    id: inputId,
    rows: rows,
    value: value !== undefined ? value : undefined,
    defaultValue: value === undefined ? defaultValue : undefined,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    onChange: e => {
      if (value === undefined) setInnerVal(e.target.value);
      onChange && onChange(e);
    },
    style: {
      width: '100%',
      padding: '15px',
      outline: `${focused ? 2 : 1}px solid ${borderColor}`,
      outlineOffset: focused ? -2 : -1,
      border: 0,
      borderRadius: 0,
      resize: 'vertical',
      background: 'var(--color-neutral-primary)',
      color: 'var(--color-text)',
      fontFamily: 'inherit',
      fontSize: 15,
      lineHeight: '1.5em'
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: lifted ? 10 : 15,
      top: lifted ? -7 : 15,
      fontSize: lifted ? 13 : 15,
      padding: lifted ? '0 5px' : 0,
      background: 'var(--color-neutral-primary)',
      color: invalid ? 'var(--color-error)' : 'var(--color-neutral-540)',
      pointerEvents: 'none',
      userSelect: 'none',
      transition: 'all var(--transition)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700
    }
  }, " *")), invalid && feedback && /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 6,
      fontSize: 13,
      color: 'var(--color-error)'
    }
  }, feedback));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/layout/Header.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DEFAULT_NAV = [{
  label: 'Promocje',
  icon: 'fa-tags',
  promo: true
}, {
  label: 'Fotografia',
  icon: 'fa-camera'
}, {
  label: 'Filmowanie',
  icon: 'fa-video'
}, {
  label: 'Studio',
  icon: 'svg:studio'
}, {
  label: 'Druk i edycja',
  icon: 'fa-print'
}, {
  label: 'Drony',
  icon: 'fa-drone',
  glyph: '\uf85f'
}, {
  label: 'Obserwacja',
  icon: 'fa-binoculars'
}, {
  label: 'Fot. mobile',
  icon: 'fa-mobile'
}, {
  label: 'Fot. analogowa',
  icon: 'fa-film'
}, {
  label: 'Kup Używane',
  icon: 'svg:used'
}, {
  label: 'Sprzedaj używane',
  icon: 'fa-arrows-rotate'
}, {
  label: 'Wypożyczalnia',
  icon: 'svg:rent'
}, {
  label: 'Więcej',
  icon: 'fa-bars'
}];

/* Custom nav icons — verbatim from cyfrowe-sylius templates/bundles/SyliusShopBundle/Icons/_{studio,used,rent}.svg.twig */
const NAV_SVG = {
  cart: {
    vb: '0 0 200 200',
    d: 'm68.9,155.66c-12.22,0-22.16,9.94-22.16,22.17s9.94,22.17,22.16,22.17,22.16-9.94,22.16-22.17-9.94-22.17-22.16-22.17ZM197.87,60.32c-1.65-1.99-4.05-3.13-6.58-3.13h-.32c-5.43,0-10.38,3.99-11.26,9.02l-16.72,55.11h-89.33L45.91,8.15c-.88-4.72-4.85-8.15-9.44-8.15H9.93C4.68,0,.32,4.13.02,9.4c-.17,2.84.83,5.63,2.74,7.65,1.82,1.93,4.25,2.99,6.84,2.99h17.9l27.23,113.74c.87,4.64,4.79,8.15,9.12,8.15l11.66-.08h93.66c5.56,0,10.5-3.9,12-9.48l18.67-64.35c.52-2.76-.2-5.57-1.97-7.69Zm-37.48,95.34c-12.22,0-22.16,9.94-22.16,22.17s9.94,22.17,22.16,22.17,22.16-9.94,22.16-22.17-9.94-22.17-22.16-22.17Z'
  },
  studio: {
    vb: '0 0 173 200',
    d: 'm173,11.8v140.7c0,3.9-1.8,7.6-4.9,9.7-3.1,2.2-7,2.6-10.5,1.1l-66.7-41.3c-4.1-1.8-6.8-6.1-6.8-10.8v-15.6h-35.7v60l27.2,27.1c3.8,3.8,3.8,10,0,13.8h0c-3.8,3.8-10,3.8-13.8,0l-22.3-22.3-22.9,22.9c-3.8,3.8-10,3.8-13.8,0h0c-3.8-3.8-3.8-10,0-13.8l26.1-26v-92.5c0-3.8,3.1-7,7-7h5.5c3.8,0,7,3.1,7,7v4h35.7v-15.6c0-4.7,2.7-9,6.8-10.8L157.6,1c3.4-1.5,7.4-1.1,10.5,1.1,3.1,2.2,4.9,5.8,4.9,9.7Z'
  },
  used: {
    vb: '0 0 241 200',
    d: 'm120.8,199.9c-24.2,0-48.5-.1-72.7,0-13.1.1-24.4-3.6-34.2-12.5C5,179.3.4,169.2.2,157.5-.1,129.1,0,100.7.2,72.3c0-10.6,4.2-20.7,11.6-28.2,9.1-9.3,20.2-14.4,33.4-14.3,3.6,0,7.2-.2,10.9,0,5.3.3,8.8-2,10.8-6.8,2.1-5,5.3-9.6,9.3-13.3C82.7,3.7,91.2.2,100.1.2c13.7-.3,27.4-.2,41.1,0,8,.1,15.1,3,21.5,7.9,4.8,3.6,8.6,8.3,11.1,13.8.5,1,1,1.9,1.5,2.9,1.5,3.4,4.9,5.4,8.5,5.1,5.5-.3,10.9-.2,16.4.2,23.3,2.1,40.1,20.3,40.4,42.4.4,28.3.4,56.6,0,84.9-.3,16.6-8.5,29.2-23.1,37.2-6.7,3.6-14.1,5.5-21.7,5.3-25,0-50.1,0-75.1,0Zm45.7-86.2c0,2.7-.5,5.4-1.4,7.9-4.2,14.9-13,25.6-27.6,31.4-7.7,3-16.1,4-24.3,2.7-9.8-1.4-17.9-6.2-25.2-12.6-3.2-2.7-7.3-2.7-10,0-2.6,2.9-2.5,7.3.4,10,0,0,.1,0,.2.1,3.6,3.5,7.6,6.4,12,8.9,8.6,4.9,18.3,7.6,28.1,7.9,19.7.5,35.9-7.2,48.7-22.1,6.2-7.4,10.4-16.4,12.1-25.9.5-2.8.7-5.7,1.5-8.8,1,.9,1.9,1.9,2.8,2.9,2.9,2.6,7.2,2.5,10-.1,2.7-2.6,2.8-6.9.2-9.6,0,0,0,0,0,0-.1-.1-.2-.2-.3-.3-4.6-4.2-9-8.6-13.4-13-.6-.6-1.2-1.2-1.8-1.8-2.7-2.6-6.9-2.6-9.6,0-5.2,4.6-10.1,9.7-15,14.6-3.1,3.1-3.2,7.3-.4,10.1s7,2.7,10.1-.3c.8-.8,1.4-1.9,2.9-2.1h0Zm-91.1-4.8c-.4-.9-.5-2-.3-3,1.3-11.1,6.8-21.3,15.2-28.6,18-16,46.3-14.6,62.6,1.6,2.6,2.8,7,3,9.8.4.1-.1.2-.2.3-.3,2.7-2.8,2.5-7.2-.6-10.1-6.6-6.5-14.6-11.3-23.5-14-17.9-5.4-34.9-3.2-50.7,6.6-14.3,8.9-22.6,22.2-26.5,38.4-.7,2.9-.8,5.8-1.3,8.8l-.6.4c-.7-1-1.5-2-2.3-2.9-2.6-2.7-7-2.8-9.8-.2s-2.8,7-.2,9.8h0c4.9,5.1,9.8,10.1,14.9,15,2.8,2.7,7.2,2.8,10,.2,5.2-5,10.2-10.1,15.2-15.2,1.6-1.6,3.1-3.6,2.1-6.1-2-5.1-7.2-7.5-11.7-3.7-1,1-1.9,2-2.7,3.1h0Z'
  },
  rent: {
    vb: '0 0 286 200',
    d: 'm75.7,121.7c0,6.5-5.1,11-10.7,11h-12.9c-.7,0-1-.3-1-1.1v-19.4c0-.7.3-1.1,1-1.1h12.9c5.6,0,10.7,4.1,10.7,10.5Zm210.3-36v95.2c0,10.5-8.5,19-19.1,19H19.1c-10.5,0-19.1-8.5-19.1-19v-95.2c0-10.5,8.5-19,19.1-19h26.3L124.2,16.8c1.1-9.4,9.1-16.8,18.8-16.8s17.7,7.3,18.8,16.8l78.8,49.9h26.3c10.5,0,19.1,8.5,19.1,19Zm-223.6-19h161.2l-63.1-40c-2.9,6.7-9.6,11.4-17.4,11.4s-14.5-4.7-17.4-11.4l-63.1,40Zm25.3,104.1c0-.5-.1-1-.3-1.6l-12.7-26.9c-.2-.5-.3-.9-.3-1.4,0-.7.3-1.3,1-1.7,5.9-3.2,10.2-9.6,10.2-17.6,0-11.3-8.6-19.9-19.9-19.9h-21.5c-2,0-3.1,1.2-3.1,3.1v65c0,2,1.2,3.1,3.1,3.1h3.7c2,0,3.1-1.2,3.1-3.1v-26.7c0-.7.3-1,1-1h10c1.1,0,1.8.5,2.2,1.5l12.4,26.6c.8,1.9,2.1,2.8,3.9,2.8h4.8c1.6,0,2.4-.9,2.4-2.2Zm53-4.1c0-2-1.2-3.1-3.1-3.1h-28.8c-.7,0-1.1-.3-1.1-1.1v-19.9c0-.7.3-1.1,1.1-1.1h24.6c2,0,3.1-1.2,3.1-3.1v-3.1c0-2-1.2-3.1-3.1-3.1h-24.6c-.7,0-1.1-.3-1.1-1v-18.9c0-.7.3-1.1,1.1-1.1h26.7c2,0,3.1-1.2,3.1-3.1v-3.1c0-2-1.1-3.1-3.1-3.1h-34.6c-2,0-3.1,1.2-3.1,3.1v65c0,2,1.2,3.1,3.1,3.1h36.7c2,0,3.1-1.2,3.1-3.1v-3.1Zm61.3-61.8c0-2-1.2-3.1-3.1-3.1h-3.7c-2,0-3.1,1.2-3.1,3.1v43.4c0,.6-.3.9-.7.9s-.6-.1-.8-.5l-25.5-44.3c-1.2-2-2.4-2.6-4.5-2.6h-4.1c-2,0-3.1,1.2-3.1,3.1v65c0,2,1.2,3.1,3.1,3.1h3.7c2,0,3.1-1.2,3.1-3.1v-46.2c0-.6.3-1.1.7-1.1s.6.2.9.6l26.6,46.6c1.2,2.1,2.2,3.1,4.2,3.1h3.1c2,0,3.1-1.2,3.1-3.1v-65Zm59.2,0c0-2-1.2-3.1-3.1-3.1h-43.5c-2,0-3.1,1.2-3.1,3.1v3.1c0,2,1.2,3.1,3.1,3.1h15.7c.7,0,1.1.3,1.1,1.1v57.6c0,2,1.1,3.1,3.1,3.1h3.7c2,0,3.1-1.2,3.1-3.1v-57.6c0-.7.3-1.1,1-1.1h15.7c2,0,3.1-1.2,3.1-3.1v-3.1Z'
  }
};
const PROMO_BG = {
  orange: {
    bg: 'var(--color-orange)',
    fg: 'var(--color-neutral-secondary)'
  },
  red: {
    bg: 'var(--color-primary)',
    fg: '#fff'
  },
  yellow: {
    bg: 'var(--color-tertiary)',
    fg: 'var(--color-neutral-secondary)'
  },
  'turquoise-dark': {
    bg: 'var(--color-secondary-650)',
    fg: '#fff'
  },
  turquoise: {
    bg: 'var(--color-secondary-100)',
    fg: 'var(--color-neutral-secondary)'
  },
  coral: {
    bg: 'var(--color-coral)',
    fg: 'var(--color-neutral-secondary)'
  },
  black: {
    bg: 'var(--color-neutral-secondary)',
    fg: '#fff'
  },
  neutral: {
    bg: 'var(--color-neutral-100)',
    fg: 'var(--color-neutral-secondary)'
  }
};
function Badge({
  count
}) {
  if (count == null) return null;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: -2,
      right: -6,
      minWidth: 16,
      height: 16,
      padding: '0 4px',
      borderRadius: 50,
      background: 'var(--color-tertiary)',
      color: 'var(--color-neutral-secondary)',
      fontSize: 12,
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      lineHeight: 1
    }
  }, count);
}
const SLOGAN_PATHS = ["M.35,8.11c-.22,0-.35-.13-.35-.35V.47C0,.25.13.12.35.12h.41c.22,0,.35.13.35.35v6.47c0,.08.04.12.12.12h3.21c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35H.35Z", "M6.15,8.11c-.22,0-.35-.13-.35-.35V.47c0-.22.13-.35.35-.35h3.88c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-3c-.08,0-.12.04-.12.12v2.12c0,.08.04.12.12.12h2.76c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-2.76c-.08,0-.12.04-.12.12v2.23c0,.08.04.12.12.12h3.23c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-4.11Z", "M12.38,8.11c-.22,0-.35-.13-.35-.35V.47c0-.22.13-.35.35-.35h2.47c1.27,0,2.29,1.08,2.29,2.35s-1.02,2.35-2.29,2.35h-1.59c-.08,0-.12.04-.12.12v2.82c0,.22-.13.35-.35.35h-.41ZM14.76,3.76c.61,0,1.26-.45,1.26-1.29s-.65-1.29-1.26-1.29h-1.5c-.08,0-.12.04-.12.12v2.35c0,.08.04.12.12.12h1.5Z", "M18.29,6.62c.07-.07.15-.11.24-.11.34,0,.61.66,1.55.66.75,0,1.29-.47,1.29-1.09,0-.69-.41-1.05-1.35-1.5-1.19-.56-1.95-1.21-1.95-2.49C18.07,1.01,18.93,0,20.31,0,21.31,0,22.34.67,22.34,1.05c0,.08-.04.16-.12.25l-.27.28c-.08.08-.15.13-.24.13-.19,0-.63-.65-1.4-.65-.69,0-1.19.51-1.19,1.02,0,.68.38,1.05,1.34,1.46,1.28.55,2.02,1.21,2.02,2.48,0,1.18-1.08,2.21-2.41,2.21-1.07,0-1.59-.35-2.05-.86-.07-.07-.11-.15-.11-.25,0-.08.04-.18.11-.25l.26-.26Z", "M23.9,8.11c-.22,0-.35-.13-.35-.35v-.27c0-.19.05-.33.2-.55l3.83-5.61s.01-.05.01-.06c0-.06-.04-.09-.12-.09h-3.22c-.22,0-.35-.13-.35-.35v-.35c0-.22.13-.35.35-.35h4.57c.22,0,.35.13.35.35v.26c0,.19-.09.38-.22.56l-3.81,5.57s-.05.07-.05.09c0,.06.06.09.15.09h3.69c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-5.04Z", "M35.9,8.11c-.07.06-.15.08-.25.08s-.2-.04-.29-.08l-3.42-2s-.05-.02-.07-.02c-.08,0-.14.07-.16.14l-.48,1.6c-.06.19-.19.28-.4.28h-.58c-.18,0-.27-.07-.27-.2,0-.04.01-.08.02-.13l2.35-7.35c.08-.25.2-.32.42-.32h.82c.22,0,.34.07.42.32l2.25,7.03c.01.06.02.11.02.16,0,.11-.04.19-.12.26l-.27.22ZM33.3,1.61c-.02-.08-.07-.13-.12-.13s-.09.05-.12.13l-.93,3.1c-.01.06-.02.11-.02.14,0,.11.05.16.13.21l2.21,1.29s.08.04.12.04c.07,0,.12-.05.12-.12,0-.01-.01-.04-.01-.05l-1.38-4.62Z", "M41.06,8.11c-.22,0-.35-.13-.35-.35V.47c0-.22.13-.35.35-.35h4.11c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-3.23c-.08,0-.12.04-.12.12v2.23c0,.08.04.12.12.12h2.76c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-2.76c-.08,0-.12.04-.12.12v2.94c0,.22-.13.35-.35.35h-.41Z", "M51.93,5.53c0,1.6-1.16,2.7-2.76,2.7s-2.76-1.11-2.76-2.7v-2.82C46.41,1.11,47.57,0,49.17,0s2.76,1.11,2.76,2.7v2.82ZM50.82,2.7c0-.94-.58-1.65-1.65-1.65s-1.65.71-1.65,1.65v2.82c0,.94.58,1.65,1.65,1.65s1.65-.71,1.65-1.65v-2.82Z", "M55.46,8.11c-.22,0-.35-.13-.35-.35V1.29c0-.08-.04-.12-.12-.12h-1.76c-.22,0-.35-.13-.35-.35v-.35c0-.22.13-.35.35-.35h4.88c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-1.76c-.08,0-.12.04-.12.12v6.47c0,.22-.13.35-.35.35h-.41Z", "M64.57,5.53c0,1.6-1.16,2.7-2.76,2.7s-2.76-1.11-2.76-2.7v-2.82C59.05,1.11,60.21,0,61.81,0s2.76,1.11,2.76,2.7v2.82ZM63.45,2.7c0-.94-.58-1.65-1.65-1.65s-1.65.71-1.65,1.65v2.82c0,.94.58,1.65,1.65,1.65s1.65-.71,1.65-1.65v-2.82Z", "M71.33,5.58c0,1.6-1.12,2.65-2.72,2.65s-2.63-1.15-2.63-2.82v-2.59C65.98,1.18,67.13,0,68.67,0c1.22,0,2.17.74,2.17,1.06,0,.08-.04.16-.12.25l-.27.27c-.08.08-.15.13-.24.13-.24,0-.52-.65-1.55-.65s-1.58.78-1.58,1.76v2.59c0,1.05.53,1.76,1.52,1.76,1.07,0,1.6-.65,1.6-1.59v-.09c0-.13-.02-.15-.11-.19l-2.03-1.15c-.12-.07-.19-.18-.19-.29,0-.06.02-.12.06-.19l.18-.31c.06-.13.18-.19.29-.19.06,0,.12.01.18.05l2.49,1.43c.2.12.25.22.25.44v.49Z", "M76.98,8.11c-.2,0-.34-.11-.44-.32l-1.39-2.99c-.05-.11-.13-.16-.25-.16h-1.12c-.08,0-.12.04-.12.12v3c0,.22-.13.35-.35.35h-.41c-.22,0-.35-.13-.35-.35V.47c0-.22.13-.35.35-.35h2.41c1.27,0,2.23.96,2.23,2.23,0,.89-.48,1.61-1.14,1.97-.08.05-.12.11-.12.19,0,.05.01.09.04.15l1.42,3.02c.02.06.04.12.04.18,0,.14-.09.25-.27.25h-.54ZM75.24,3.59c.62,0,1.2-.51,1.2-1.23s-.58-1.18-1.2-1.18h-1.45c-.08,0-.12.04-.12.12v2.17c0,.08.04.12.12.12h1.45Z", "M84.21,8.11c-.07.06-.15.08-.25.08s-.2-.04-.29-.08l-3.42-2s-.05-.02-.07-.02c-.08,0-.14.07-.16.14l-.48,1.6c-.06.19-.19.28-.4.28h-.58c-.18,0-.27-.07-.27-.2,0-.04.01-.08.02-.13l2.35-7.35c.08-.25.2-.32.42-.32h.82c.22,0,.34.07.42.32l2.25,7.03c.01.06.02.11.02.16,0,.11-.04.19-.12.26l-.27.22ZM81.62,1.61c-.02-.08-.07-.13-.12-.13s-.09.05-.12.13l-.93,3.1c-.01.06-.02.11-.02.14,0,.11.05.16.13.21l2.21,1.29s.08.04.12.04c.07,0,.12-.05.12-.12,0-.01-.01-.04-.01-.05l-1.38-4.62Z", "M86.08,8.11c-.22,0-.35-.13-.35-.35V.47c0-.22.13-.35.35-.35h4.11c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-3.23c-.08,0-.12.04-.12.12v2.23c0,.08.04.12.12.12h2.76c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-2.76c-.08,0-.12.04-.12.12v2.94c0,.22-.13.35-.35.35h-.41Z", "M91.9,8.11c-.22,0-.35-.13-.35-.35V.47c0-.22.13-.35.35-.35h.41c.22,0,.35.13.35.35v7.29c0,.22-.13.35-.35.35h-.41Z", "M99.61,8.11c-.07.06-.15.08-.25.08s-.2-.04-.29-.08l-3.42-2s-.05-.02-.07-.02c-.08,0-.14.07-.16.14l-.48,1.6c-.06.19-.19.28-.4.28h-.58c-.18,0-.27-.07-.27-.2,0-.04.01-.08.02-.13l2.35-7.35c.08-.25.2-.32.42-.32h.82c.22,0,.34.07.42.32l2.25,7.03c.01.06.02.11.02.16,0,.11-.04.19-.12.26l-.27.22ZM97.01,1.61c-.02-.08-.07-.13-.12-.13s-.09.05-.12.13l-.93,3.1c-.01.06-.02.11-.02.14,0,.11.05.16.13.21l2.21,1.29s.08.04.12.04c.07,0,.12-.05.12-.12,0-.01-.01-.04-.01-.05l-1.38-4.62Z", "M.35,20.45c-.22,0-.35-.13-.35-.35v-7.29c0-.22.13-.35.35-.35h.41c.22,0,.35.13.35.35v6.47c0,.08.04.12.12.12h3.21c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35H.35Z", "M6.15,20.45c-.22,0-.35-.13-.35-.35v-7.29c0-.22.13-.35.35-.35h3.88c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-3c-.08,0-.12.04-.12.12v2.12c0,.08.04.12.12.12h2.76c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-2.76c-.08,0-.12.04-.12.12v2.23c0,.08.04.12.12.12h3.23c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-4.11Z", "M12.38,20.45c-.22,0-.35-.13-.35-.35v-7.29c0-.22.13-.35.35-.35h2.47c1.27,0,2.29,1.08,2.29,2.35s-1.02,2.35-2.29,2.35h-1.59c-.08,0-.12.04-.12.12v2.82c0,.22-.13.35-.35.35h-.41ZM14.76,16.1c.61,0,1.26-.45,1.26-1.29s-.65-1.29-1.26-1.29h-1.5c-.08,0-.12.04-.12.12v2.35c0,.08.04.12.12.12h1.5Z", "M18.29,18.96c.07-.07.15-.11.24-.11.34,0,.61.66,1.55.66.75,0,1.29-.47,1.29-1.09,0-.69-.41-1.05-1.35-1.5-1.19-.56-1.95-1.21-1.95-2.49,0-1.07.86-2.08,2.25-2.08,1,0,2.02.67,2.02,1.05,0,.08-.04.16-.12.25l-.27.28c-.08.08-.15.13-.24.13-.19,0-.63-.65-1.4-.65-.69,0-1.19.51-1.19,1.02,0,.68.38,1.05,1.34,1.46,1.28.55,2.02,1.21,2.02,2.48,0,1.18-1.08,2.21-2.41,2.21-1.07,0-1.59-.35-2.05-.86-.07-.07-.11-.15-.11-.25,0-.08.04-.18.11-.25l.26-.26Z", "M23.9,20.45c-.22,0-.35-.13-.35-.35v-.27c0-.19.05-.33.2-.55l3.83-5.61s.01-.05.01-.06c0-.06-.04-.09-.12-.09h-3.22c-.22,0-.35-.13-.35-.35v-.35c0-.22.13-.35.35-.35h4.57c.22,0,.35.13.35.35v.26c0,.19-.09.38-.22.56l-3.81,5.57s-.05.07-.05.09c0,.06.06.09.15.09h3.69c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-5.04Z", "M32.71,20.45c-.22,0-.35-.13-.35-.35v-2.82c0-.13-.06-.22-.16-.26-1.22-.34-1.95-1.32-1.95-2.68v-1.53c0-.22.13-.35.35-.35h.41c.22,0,.35.13.35.35v1.53c0,.94.46,1.7,1.53,1.7s1.53-.76,1.53-1.7v-1.53c0-.22.13-.35.35-.35h.41c.22,0,.35.13.35.35v1.53c0,1.33-.72,2.35-1.89,2.67-.13.04-.16.14-.16.27v2.82c0,.22-.13.35-.35.35h-.41Z", "M40.47,20.45c-.22,0-.35-.13-.35-.35v-7.29c0-.22.13-.35.35-.35h4.11c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-3.23c-.08,0-.12.04-.12.12v2.23c0,.08.04.12.12.12h2.76c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-2.76c-.08,0-.12.04-.12.12v2.94c0,.22-.13.35-.35.35h-.41Z", "M46.29,20.45c-.22,0-.35-.13-.35-.35v-7.29c0-.22.13-.35.35-.35h.41c.22,0,.35.13.35.35v7.29c0,.22-.13.35-.35.35h-.41Z", "M49.05,20.45c-.22,0-.35-.13-.35-.35v-7.29c0-.22.13-.35.35-.35h.41c.22,0,.35.13.35.35v6.47c0,.08.04.12.12.12h3.21c.22,0,.35.13.35.35v.35c0,.22-.13.35-.35.35h-4.09Z", "M60.32,20.45c-.22,0-.35-.13-.35-.35v-5.44c0-.08-.05-.14-.09-.14-.04,0-.07.02-.09.09l-1.19,3.35c-.08.21-.24.32-.42.32h-.75c-.2,0-.35-.11-.42-.32l-1.19-3.35c-.02-.07-.07-.11-.11-.11-.05,0-.08.05-.08.15v5.44c0,.22-.13.35-.35.35h-.41c-.22,0-.35-.13-.35-.35v-7.29c0-.22.13-.35.35-.35h1.03c.22,0,.34.11.4.28l1.39,4.1c.02.07.07.12.11.12.05,0,.09-.05.13-.12l1.39-4.1c.06-.18.18-.28.4-.28h1.03c.22,0,.35.13.35.35v7.29c0,.22-.13.35-.35.35h-.41Z"];

/** Brand slogan "Lepsza fotografia / Lepszy film" — vector artwork from assets/logo/cyfrowe-slogan.svg (as in production .logo-header__slogan). */
function Slogan({
  width = 120
}) {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 20.57",
    width: width,
    role: "img",
    "aria-label": "Lepsza fotografia, lepszy film",
    fill: "#1d1d1b",
    style: {
      display: 'block',
      height: 'auto',
      opacity: 0.85,
      flexShrink: 0
    }
  }, SLOGAN_PATHS.map((d, i) => /*#__PURE__*/React.createElement("path", {
    key: i,
    d: d
  })));
}

/** Utility action: icon (with optional state badge / logged-in check) + label below. */
function UtilityAction({
  icon,
  label,
  badge,
  loggedInCheck,
  onClick
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      padding: '4px 12px',
      color: h ? 'var(--color-title)' : 'var(--color-neutral-800)',
      fontSize: 13,
      fontFamily: 'var(--font-sans)',
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      fontSize: 21,
      display: 'inline-flex'
    }
  }, icon === 'svg:cart' ? /*#__PURE__*/React.createElement(CartIcon, {
    size: 21
  }) : /*#__PURE__*/React.createElement("i", {
    className: icon
  }), /*#__PURE__*/React.createElement(Badge, {
    count: badge
  }), loggedInCheck && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: -2,
      right: -6,
      width: 15,
      height: 15,
      borderRadius: 50,
      background: 'var(--color-tertiary)',
      color: 'var(--color-neutral-secondary)',
      fontSize: 9,
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-check"
  }))), label);
}

/** Cart icon — verbatim from cyfrowe-sylius Icons/_cart.svg.twig (used instead of fa-cart-shopping). */
function CartIcon({
  size = 21
}) {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: NAV_SVG.cart.vb,
    width: size,
    height: size,
    "aria-hidden": "true",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("path", {
    fill: "currentColor",
    d: NAV_SVG.cart.d
  }));
}

/** Nav icon, 22px tall like production .main-nav__icon: FA Pro solid glyph or one of the shop's custom SVGs. */
function NavIcon({
  item
}) {
  if (item.icon && item.icon.startsWith('svg:')) {
    const s = NAV_SVG[item.icon.slice(4)];
    return /*#__PURE__*/React.createElement("svg", {
      viewBox: s.vb,
      style: {
        height: 22,
        width: 'auto',
        display: 'block'
      },
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("path", {
      fill: "currentColor",
      d: s.d
    }));
  }
  if (item.glyph) {
    return /*#__PURE__*/React.createElement("i", {
      "aria-hidden": "true",
      style: {
        fontFamily: "'Font Awesome 6 Pro'",
        fontWeight: 900,
        fontStyle: 'normal',
        fontSize: 22,
        lineHeight: '22px',
        height: 22
      }
    }, item.glyph);
  }
  return /*#__PURE__*/React.createElement("i", {
    className: `fa-solid ${item.icon}`,
    "aria-hidden": "true",
    style: {
      fontSize: 22,
      lineHeight: '22px',
      height: 22
    }
  });
}
function NavItem({
  item,
  onNav
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav && onNav(item.promo ? 'promotions' : 'listing');
    },
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      flex: '1 1 0',
      minWidth: 0,
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      padding: '12px 6px 10px',
      color: '#fff',
      fontSize: 13,
      fontWeight: item.promo ? 700 : 400,
      textDecoration: 'none',
      background: item.promo || h ? 'var(--color-neutral-800)' : 'transparent',
      transition: 'background var(--transition)'
    }
  }, /*#__PURE__*/React.createElement(NavIcon, {
    item: item
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: 'nowrap'
    }
  }, item.label));
}
function PromoStrip({
  text,
  variant,
  onClose,
  mobile
}) {
  const c = PROMO_BG[variant] || PROMO_BG.orange;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: c.bg,
      color: c.fg,
      fontSize: mobile ? 12 : 14,
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1366,
      margin: '0 auto',
      padding: mobile ? '8px 36px 8px 12px' : '12px 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      textAlign: 'center',
      lineHeight: 1.4
    }
  }, /*#__PURE__*/React.createElement("span", {
    dangerouslySetInnerHTML: {
      __html: text
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Zamknij",
    style: {
      position: 'absolute',
      right: mobile ? 10 : 18,
      top: '50%',
      transform: 'translateY(-50%)',
      color: c.fg,
      fontSize: 16,
      lineHeight: 1,
      opacity: .75
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-xmark"
  }))));
}

/**
 * Cyfrowe storefront header (current production layout).
 * - desktop `full`: promo bar → logo + slogan + outline search ("Znajdź
 *   produkt…") + utility actions (Zaloguj · Salony · Kontakt · Ulubione ·
 *   Koszyk) → black, full-width, icon-above-label category nav.
 * - mobile `full`: promo bar → compact icon bar + full-width search.
 * - `simple` (either screen): minimal checkout chrome — logo + optional login.
 * Composes Logo. Needs Font Awesome loaded for the icons.
 */
function Header({
  screen = 'desktop',
  variant = 'full',
  loggedIn = false,
  userName = 'Jan',
  cartCount = null,
  wishlistCount = null,
  promo = 'Festiwal ŚwiatłoSiła 2026 - kup bilety w niższej cenie tylko do 30 czerwca!',
  promoVariant = 'orange',
  showPromo = true,
  showSlogan = true,
  navItems = DEFAULT_NAV,
  searchPlaceholder = 'Znajdź produkt...',
  onNav,
  style = {},
  ...rest
}) {
  const [promoOpen, setPromoOpen] = React.useState(showPromo);
  const isSimple = variant === 'simple';
  const sans = 'var(--font-sans)';

  // -------- MOBILE --------
  if (screen === 'mobile') {
    return /*#__PURE__*/React.createElement("header", _extends({
      style: {
        width: 375,
        background: '#fff',
        boxShadow: 'var(--shadow-header-mobile)',
        fontFamily: sans,
        ...style
      }
    }, rest), !isSimple && promoOpen && promo && /*#__PURE__*/React.createElement(PromoStrip, {
      text: promo,
      variant: promoVariant,
      mobile: true,
      onClose: () => setPromoOpen(false)
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '12px 14px'
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "#",
      onClick: e => {
        e.preventDefault();
        onNav && onNav('home');
      },
      style: {
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
      height: 39,
      color: "var(--color-neutral-secondary)"
    })), isSimple ? /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        fontSize: 20,
        color: 'var(--color-neutral-800)'
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: loggedIn ? 'fa-solid fa-user-check' : 'fa-regular fa-user'
    })) : /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        marginLeft: 'auto',
        color: 'var(--color-neutral-800)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      "aria-label": "Szukaj",
      style: {
        fontSize: 19,
        color: 'inherit'
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: "fa-solid fa-magnifying-glass"
    })), /*#__PURE__*/React.createElement("button", {
      "aria-label": loggedIn ? userName : 'Zaloguj',
      style: {
        fontSize: 19,
        color: 'inherit'
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: loggedIn ? 'fa-solid fa-user-check' : 'fa-regular fa-user'
    })), /*#__PURE__*/React.createElement("button", {
      "aria-label": "Ulubione",
      style: {
        fontSize: 19,
        color: 'inherit',
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: "fa-regular fa-heart"
    }), /*#__PURE__*/React.createElement(Badge, {
      count: wishlistCount
    })), /*#__PURE__*/React.createElement("button", {
      "aria-label": "Koszyk",
      style: {
        fontSize: 19,
        color: 'inherit',
        position: 'relative'
      },
      onClick: () => onNav && onNav('cart')
    }, /*#__PURE__*/React.createElement(CartIcon, {
      size: 19
    }), /*#__PURE__*/React.createElement(Badge, {
      count: cartCount
    })), /*#__PURE__*/React.createElement("button", {
      "aria-label": "Menu",
      style: {
        fontSize: 20,
        color: 'inherit'
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: "fa-solid fa-bars"
    })))), !isSimple && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 14px 12px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        height: 42,
        border: '1px solid var(--color-control-basic)'
      }
    }, /*#__PURE__*/React.createElement("input", {
      placeholder: searchPlaceholder,
      style: {
        flex: 1,
        height: '100%',
        border: 0,
        outline: 0,
        padding: '0 12px',
        fontFamily: sans,
        fontSize: 14,
        background: 'transparent'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 42,
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 17,
        color: 'var(--color-neutral-500)'
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: "fa-solid fa-magnifying-glass"
    })))));
  }

  // -------- DESKTOP SIMPLE (checkout) --------
  if (isSimple) {
    return /*#__PURE__*/React.createElement("header", _extends({
      style: {
        background: '#fff',
        borderBottom: '1px solid var(--color-neutral-100)',
        fontFamily: sans,
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 1366,
        margin: '0 auto',
        padding: '20px 15px',
        display: 'flex',
        alignItems: 'center',
        gap: 20
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "#",
      onClick: e => {
        e.preventDefault();
        onNav && onNav('home');
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 20
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
      height: 49,
      color: "var(--color-neutral-secondary)"
    }), showSlogan && /*#__PURE__*/React.createElement(Slogan, {
      width: 110
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginLeft: 'auto',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 13,
        color: 'var(--color-neutral-680)'
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: "fa-solid fa-lock",
      style: {
        color: 'var(--color-secondary-650)'
      }
    }), " Bezpieczne zakupy", loggedIn && /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 18,
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontSize: 12,
        color: 'var(--color-neutral-800)'
      }
    }, /*#__PURE__*/React.createElement("i", {
      className: "fa-solid fa-user-check",
      style: {
        fontSize: 20
      }
    }), userName))));
  }

  // -------- DESKTOP FULL --------
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      background: '#fff',
      boxShadow: 'var(--shadow-header)',
      fontFamily: sans,
      ...style
    }
  }, rest), promoOpen && promo && /*#__PURE__*/React.createElement(PromoStrip, {
    text: promo,
    variant: promoVariant,
    onClose: () => setPromoOpen(false)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1366,
      margin: '0 auto',
      padding: '18px 15px',
      display: 'flex',
      alignItems: 'center',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav && onNav('home');
    },
    style: {
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    height: 60,
    color: "var(--color-neutral-secondary)"
  }), showSlogan && /*#__PURE__*/React.createElement(Slogan, {
    width: 120
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      height: 48,
      border: '1px solid var(--color-control-basic)',
      maxWidth: 720
    }
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: searchPlaceholder,
    style: {
      flex: 1,
      height: '100%',
      border: 0,
      outline: 0,
      padding: '0 16px',
      fontFamily: sans,
      fontSize: 15,
      background: 'transparent'
    }
  }), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Szukaj",
    style: {
      width: 52,
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 18,
      color: 'var(--color-neutral-680)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-magnifying-glass"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(UtilityAction, {
    icon: loggedIn ? 'fa-regular fa-user' : 'fa-regular fa-user',
    loggedInCheck: loggedIn,
    label: loggedIn ? userName : 'Zaloguj',
    onClick: () => onNav && onNav('login')
  }), /*#__PURE__*/React.createElement(UtilityAction, {
    icon: "fa-regular fa-location-dot",
    label: "Salony"
  }), /*#__PURE__*/React.createElement(UtilityAction, {
    icon: "fa-regular fa-phone",
    label: "Kontakt"
  }), /*#__PURE__*/React.createElement(UtilityAction, {
    icon: "fa-regular fa-heart",
    label: "Ulubione",
    badge: wishlistCount
  }), /*#__PURE__*/React.createElement(UtilityAction, {
    icon: "svg:cart",
    label: "Koszyk",
    badge: cartCount,
    onClick: () => onNav && onNav('cart')
  }))), /*#__PURE__*/React.createElement("nav", {
    style: {
      background: 'var(--color-main-nav-primary)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1366,
      margin: '0 auto',
      padding: '0 15px',
      display: 'flex',
      alignItems: 'stretch'
    }
  }, navItems.map(it => /*#__PURE__*/React.createElement(NavItem, {
    key: it.label,
    item: it,
    onNav: onNav
  })))));
}
Object.assign(__ds_scope, { Header });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Header.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumbs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Cyfrowe breadcrumbs (cyfrowe-sylius .breadcrumbs). Links are black
 * (link--color-title, underline on hover); the current page is neutral-540;
 * slash separators are neutral-200.
 * Pass `items` as [{ label, href }] — the last entry renders as current.
 */
function Breadcrumbs({
  items = [],
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    "aria-label": "Breadcrumb",
    style: {
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("ol", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 6,
      listStyle: 'none',
      margin: 0,
      padding: 0
    }
  }, items.map((it, i) => {
    const isLast = i === items.length - 1;
    return /*#__PURE__*/React.createElement("li", {
      key: i,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 13,
        lineHeight: '1em',
        color: 'var(--color-neutral-540)'
      }
    }, i > 0 && /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        fontSize: '1.4em',
        color: 'var(--color-neutral-200)'
      }
    }, "/"), isLast || !it.href ? /*#__PURE__*/React.createElement("span", {
      "aria-current": isLast ? 'page' : undefined,
      style: {
        maxWidth: 350,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        color: 'var(--color-neutral-540)'
      }
    }, it.label) : /*#__PURE__*/React.createElement("a", {
      href: it.href,
      style: {
        color: 'var(--color-title)',
        textDecoration: 'none'
      },
      onMouseEnter: e => e.currentTarget.style.textDecoration = 'underline',
      onMouseLeave: e => e.currentTarget.style.textDecoration = 'none'
    }, it.label));
  })));
}
Object.assign(__ds_scope, { Breadcrumbs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumbs.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Link.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Cyfrowe inline link. Default is the muted grey link colour that darkens to
 * black on hover. `variant="highlight"` uses the turquoise highlight colour;
 * `variant="promotion"` uses red. `underline` toggles the underline.
 */
function Link({
  children,
  href = '#',
  variant = 'default',
  underline = false,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const COLORS = {
    default: ['var(--color-link)', 'var(--color-link-hover)'],
    highlight: ['var(--color-highlight)', 'var(--color-highlight-hover)'],
    promotion: ['var(--color-promotion)', 'var(--color-promotion-hover)']
  };
  const [base, hov] = COLORS[variant] || COLORS.default;
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      color: hover ? hov : base,
      textDecoration: underline ? 'underline' : 'none',
      textUnderlineOffset: 2,
      fontFamily: 'var(--font-sans)',
      fontSize: 'inherit',
      cursor: 'pointer',
      transition: 'color var(--transition)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Link });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Link.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/Footer.jsx
try { (() => {
const NS_F = window.CyfroweDesignSystem_7dee56;
const {
  Logo: FooterLogo
} = NS_F;
function Footer() {
  const cols = [{
    h: 'Pomoc',
    items: ['Centrum pomocy', 'Status zamówienia', 'Dostawa i płatności', 'Zwroty i reklamacje', 'Gwarancja', 'Kontakt']
  }, {
    h: 'O Cyfrowe.pl',
    items: ['O nas', 'Salony stacjonarne', 'Praca', 'Blog', 'Opinie o sklepie', 'Newsletter']
  }, {
    h: 'Usługi',
    items: ['Cyfrowe.rent', 'Pro Video', 'Dla firm', 'Usługi foto', 'Kursy i szkolenia', 'Skup używanego']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: '#fff',
      borderTop: '1px solid var(--color-neutral-100)',
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-neutral-50)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1366,
      margin: '0 auto',
      padding: '24px 15px',
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16
    }
  }, [{
    i: 'fa-medal',
    t: 'Ponad 20 lat doświadczenia',
    d: '600 tys. zamówień'
  }, {
    i: 'fa-people-group',
    t: '54 pasjonatów w zespole',
    d: 'profesjonalne doradztwo'
  }, {
    i: 'fa-box-open',
    t: 'Ponad 23 tysiące produktów',
    d: 'prawie 400 marek'
  }, {
    i: 'fa-star',
    t: '97% pozytywnych opinii',
    d: 'potwierdzone przez klientów'
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.t,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `fa-solid ${s.i}`,
    style: {
      fontSize: 28,
      color: 'var(--color-secondary-650)'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--color-title)'
    }
  }, s.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--color-neutral-540)'
    }
  }, s.d)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1366,
      margin: '0 auto',
      padding: '40px 15px',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(FooterLogo, {
    height: 36
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      lineHeight: '1.6em',
      color: 'var(--color-neutral-540)',
      marginTop: 16,
      maxWidth: 280
    }
  }, "Internetowy sklep fotograficzny. Zakupy online oraz stacjonarnie w Warszawie, Gda\u0144sku, Poznaniu i Katowicach."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 18
    }
  }, ['facebook-f', 'instagram', 'youtube', 'tiktok'].map(s => /*#__PURE__*/React.createElement("a", {
    key: s,
    href: "#",
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'var(--color-neutral-50)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--color-neutral-680)',
      fontSize: 16
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `fa-brands fa-${s}`
  }))))), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--color-title)',
      marginBottom: 14
    }
  }, c.h), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, c.items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontSize: 13,
      color: 'var(--color-neutral-680)'
    }
  }, it))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--color-neutral-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1366,
      margin: '0 auto',
      padding: '18px 15px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--color-neutral-400)'
    }
  }, "\xA9 2026 Cyfrowe.pl \u2014 wszystkie prawa zastrze\u017Cone"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/payments/visa-logo.svg",
    height: "22",
    alt: "Visa"
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/payments/mastercard-simple-logo.svg",
    height: "22",
    alt: "Mastercard"
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/payments/autopay-logo.svg",
    height: "22",
    alt: "Autopay"
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/couriers/dpd-logo.svg",
    height: "20",
    alt: "DPD"
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/couriers/inpost-logo.svg",
    height: "20",
    alt: "InPost"
  })))));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/HomePage.jsx
try { (() => {
const NS_H = window.CyfroweDesignSystem_7dee56;
const {
  ProductCard: PC_H,
  Button: Btn_H,
  PromotionLabel: PL_H
} = NS_H;
function Hero({
  onNav
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: 16,
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(110deg, #1a1a1a 0%, #2b2b2b 60%, #3a2a24 100%)',
      color: '#fff',
      padding: '48px 44px',
      minHeight: 320,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(PL_H, {
    variant: "sale"
  }, "Cashback do 2 000 z\u0142"), /*#__PURE__*/React.createElement("h1", {
    style: {
      color: '#fff',
      fontSize: 40,
      lineHeight: 1.1,
      margin: '16px 0 12px',
      maxWidth: 440
    }
  }, "Wiosenny cashback na bezlusterkowce"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      color: 'rgba(255,255,255,.8)',
      maxWidth: 420,
      lineHeight: 1.5,
      margin: '0 0 28px'
    }
  }, "Kup aparat Sony, Canon lub Nikon w zestawie z obiektywem i odbierz zwrot got\xF3wki. Promocja trwa do ko\u0144ca miesi\u0105ca."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Btn_H, {
    variant: "primary",
    size: "large",
    onClick: () => onNav('listing')
  }, "Zobacz ofert\u0119"), /*#__PURE__*/React.createElement(Btn_H, {
    variant: "border-secondary",
    size: "large",
    style: {
      '--button-text-color': '#fff',
      color: '#fff',
      boxShadow: 'inset 0 0 0 1px #fff'
    }
  }, "Jak to dzia\u0142a?"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateRows: '1fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-secondary)',
      color: '#fff',
      padding: '24px 26px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700
    }
  }, "Cyfrowe.rent"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      opacity: .9,
      margin: '6px 0 0'
    }
  }, "Wypo\u017Cycz sprz\u0119t foto-video na weekend lub d\u0142u\u017Cej.")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-tertiary)',
      color: 'var(--color-title)',
      padding: '24px 26px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700
    }
  }, "Outlet -40%"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      margin: '6px 0 0'
    }
  }, "Sprz\u0119t powystawowy z pe\u0142n\u0105 gwarancj\u0105."))));
}
function Categories({
  onNav
}) {
  const cats = [{
    n: 'Aparaty',
    i: 'fa-camera'
  }, {
    n: 'Obiektywy',
    i: 'fa-circle-dot'
  }, {
    n: 'Drony',
    i: 'fa-helicopter'
  }, {
    n: 'Oświetlenie',
    i: 'fa-lightbulb'
  }, {
    n: 'Statywy',
    i: 'fa-grip-lines-vertical'
  }, {
    n: 'Audio',
    i: 'fa-microphone'
  }, {
    n: 'Karty i dyski',
    i: 'fa-sd-card'
  }, {
    n: 'Akcesoria',
    i: 'fa-sliders'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 24,
      marginBottom: 18
    }
  }, "Popularne kategorie"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(8, 1fr)',
      gap: 12
    }
  }, cats.map(c => /*#__PURE__*/React.createElement("a", {
    key: c.n,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav('listing');
    },
    style: {
      background: '#fff',
      boxShadow: 'inset 0 0 0 1px var(--color-neutral-100)',
      padding: '22px 10px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 10,
      textAlign: 'center',
      transition: 'box-shadow .2s'
    },
    onMouseEnter: e => e.currentTarget.style.boxShadow = 'var(--shadow-card)',
    onMouseLeave: e => e.currentTarget.style.boxShadow = 'inset 0 0 0 1px var(--color-neutral-100)'
  }, /*#__PURE__*/React.createElement("i", {
    className: `fa-solid ${c.i}`,
    style: {
      fontSize: 26,
      color: 'var(--color-neutral-800)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--color-title)'
    }
  }, c.n)))));
}
function Bestsellers({
  onAdd,
  onNav
}) {
  const items = window.CFK.PRODUCTS.slice(0, 5);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 24
    }
  }, "Bestsellery tygodnia"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav('listing');
    },
    style: {
      fontSize: 14,
      color: 'var(--color-highlight)',
      fontWeight: 700
    }
  }, "Zobacz wszystkie ", /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-angle-right"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: 16
    }
  }, items.map(p => /*#__PURE__*/React.createElement(PC_H, {
    key: p.id,
    name: p.name,
    image: p.img,
    price: p.price,
    oldPrice: p.oldPrice,
    rating: p.rating,
    reviews: p.reviews,
    labels: p.labels,
    availability: p.availability,
    realization: p.realization,
    onAddToCart: () => onAdd(p),
    href: "#"
  }))));
}
function Services() {
  const svc = [{
    n: 'Wypożyczalnia',
    d: 'Cyfrowe.rent',
    i: 'fa-camera-retro'
  }, {
    n: 'Pro Video',
    d: 'Sprzęt dla profesjonalistów',
    i: 'fa-clapperboard'
  }, {
    n: 'Dla firm',
    d: 'Oferta B2B i faktury',
    i: 'fa-briefcase'
  }, {
    n: 'Skup używanego',
    d: 'Wymień sprzęt na nowy',
    i: 'fa-arrows-rotate'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 24,
      marginBottom: 18
    }
  }, "Wi\u0119cej ni\u017C sklep"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16
    }
  }, svc.map(s => /*#__PURE__*/React.createElement("a", {
    key: s.n,
    href: "#",
    style: {
      background: '#fff',
      boxShadow: 'inset 0 0 0 1px var(--color-neutral-100)',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `fa-solid ${s.i}`,
    style: {
      fontSize: 26,
      color: 'var(--color-secondary-650)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--color-title)',
      marginTop: 6
    }
  }, s.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--color-neutral-540)'
    }
  }, s.d, " ", /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-angle-right",
    style: {
      marginLeft: 4
    }
  }))))));
}
function HomePage({
  onAdd,
  onNav
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1366,
      margin: '0 auto',
      padding: '0 15px 40px'
    }
  }, /*#__PURE__*/React.createElement(Hero, {
    onNav: onNav
  }), /*#__PURE__*/React.createElement(Categories, {
    onNav: onNav
  }), /*#__PURE__*/React.createElement(Bestsellers, {
    onAdd: onAdd,
    onNav: onNav
  }), /*#__PURE__*/React.createElement(Services, null));
}
window.HomePage = HomePage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/HomePage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/ListingPage.jsx
try { (() => {
const NS_L = window.CyfroweDesignSystem_7dee56;
const {
  ProductCard: PC_L,
  Breadcrumbs: BC_L,
  Select: Sel_L,
  CheckboxListItem: CLI_L,
  PromotionLabel: PL_L,
  Button: Btn_L
} = NS_L;
function FilterGroup({
  title,
  children,
  defaultOpen = true
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid var(--color-neutral-100)',
      padding: '16px 0'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(!open),
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--color-title)'
    }
  }, title, /*#__PURE__*/React.createElement("i", {
    className: `fa-solid fa-angle-${open ? 'up' : 'down'}`,
    style: {
      fontSize: 13,
      color: 'var(--color-neutral-400)'
    }
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, children));
}
function ListingPage({
  onAdd
}) {
  const [sort, setSort] = React.useState('Popularność');
  const brands = [['Canon', 1240], ['Sony', 980], ['Nikon', 612], ['Fujifilm', 430], ['DJI', 218]];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1366,
      margin: '0 auto',
      padding: '12px 15px 40px'
    }
  }, /*#__PURE__*/React.createElement(BC_L, {
    items: [{
      label: 'Strona główna',
      href: '#'
    }, {
      label: 'Aparaty',
      href: '#'
    }, {
      label: 'Bezlusterkowce'
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      margin: '12px 0 20px',
      flexWrap: 'wrap',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 28
    }
  }, "Aparaty bezlusterkowe ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 400,
      color: 'var(--color-neutral-540)'
    }
  }, "(248 produkt\xF3w)")), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 240
    }
  }, /*#__PURE__*/React.createElement(Sel_L, {
    label: "Sortuj wed\u0142ug",
    options: ['Popularność', 'Cena: rosnąco', 'Cena: malejąco', 'Najnowsze', 'Najwyżej oceniane'],
    value: sort,
    onChange: v => setSort(v)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '260px 1fr',
      gap: 28,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("aside", {
    style: {
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--color-title)',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-sliders"
  }), " Filtry"), /*#__PURE__*/React.createElement(FilterGroup, {
    title: "Marka"
  }, brands.map(([b, n]) => /*#__PURE__*/React.createElement(CLI_L, {
    key: b,
    title: b,
    trailing: `(${n})`,
    color: "turquoise",
    defaultChecked: b === 'Sony'
  }))), /*#__PURE__*/React.createElement(FilterGroup, {
    title: "Dost\u0119pno\u015B\u0107"
  }, /*#__PURE__*/React.createElement(CLI_L, {
    title: "Dost\u0119pne od r\u0119ki",
    trailing: "(312)",
    color: "green",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement(CLI_L, {
    title: "Na zam\xF3wienie",
    trailing: "(540)",
    color: "green"
  })), /*#__PURE__*/React.createElement(FilterGroup, {
    title: "Promocje",
    defaultOpen: false
  }, /*#__PURE__*/React.createElement(CLI_L, {
    title: "Cashback",
    trailing: "(86)"
  }), /*#__PURE__*/React.createElement(CLI_L, {
    title: "Wyprzeda\u017C",
    trailing: "(124)"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 16
    }
  }, window.CFK.PRODUCTS.map(p => /*#__PURE__*/React.createElement(PC_L, {
    key: p.id,
    name: p.name,
    image: p.img,
    price: p.price,
    oldPrice: p.oldPrice,
    rating: p.rating,
    reviews: p.reviews,
    labels: p.labels,
    availability: p.availability,
    realization: p.realization,
    onAddToCart: () => onAdd(p),
    href: "#"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Btn_L, {
    variant: "border-neutral",
    size: "large"
  }, "Poka\u017C wi\u0119cej produkt\xF3w")));
}
window.ListingPage = ListingPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/ListingPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/ProductPage.jsx
try { (() => {
const NS_P = window.CyfroweDesignSystem_7dee56;
const {
  Breadcrumbs: BC_P,
  Rating: R_P,
  Price: Pr_P,
  PriceOld: PrO_P,
  PromotionLabel: PL_P,
  Button: Btn_P,
  RadioListItem: RLI_P,
  Alert: Al_P,
  Tooltip: Tt_P
} = NS_P;
function ProductPage({
  onAdd
}) {
  const p = window.CFK.PRODUCTS[0];
  const [thumb, setThumb] = React.useState(0);
  const thumbs = [p.img, window.CFK.camImg('#1f1f1f', '#888'), window.CFK.camImg('#2b2b2b', '#c0392b'), window.CFK.camImg('#333', '#e08a3c')];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1366,
      margin: '0 auto',
      padding: '12px 15px 40px'
    }
  }, /*#__PURE__*/React.createElement(BC_P, {
    items: [{
      label: 'Strona główna',
      href: '#'
    }, {
      label: 'Aparaty',
      href: '#'
    }, {
      label: 'Bezlusterkowce',
      href: '#'
    }, {
      label: p.name
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 340px',
      gap: 28,
      marginTop: 16,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, thumbs.map((t, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => setThumb(i),
    style: {
      width: 64,
      height: 64,
      padding: 6,
      background: '#fff',
      boxShadow: `inset 0 0 0 ${thumb === i ? 2 : 1}px ${thumb === i ? 'var(--color-neutral-secondary)' : 'var(--color-neutral-200)'}`
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: t,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'contain'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: '#fff',
      boxShadow: 'inset 0 0 0 1px var(--color-neutral-100)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 420,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 14,
      left: 14,
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(PL_P, {
    variant: "sale",
    size: "small"
  }, "Cashback")), /*#__PURE__*/React.createElement("img", {
    src: thumbs[thumb],
    alt: p.name,
    style: {
      maxWidth: '82%',
      maxHeight: 380,
      objectFit: 'contain'
    }
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--color-neutral-540)',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '.04em'
    }
  }, p.brand), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 26,
      margin: '6px 0 10px',
      lineHeight: 1.2
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(R_P, {
    value: p.rating,
    count: p.reviews,
    showValue: true,
    size: 16
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--color-available-text)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-circle-check"
  }), " Dost\u0119pny \u2014 wysy\u0142ka w 24h")), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: '22px 0 0',
      padding: 0,
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, ['Matryca pełnoklatkowa 33 Mpix', 'Nagrywanie 4K 60p, 10-bit', 'Stabilizacja matrycy 5-osiowa', 'Bagnet Sony E'].map(f => /*#__PURE__*/React.createElement("li", {
    key: f,
    style: {
      display: 'flex',
      gap: 10,
      fontSize: 15,
      color: 'var(--color-text)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-check",
    style: {
      color: 'var(--color-positive)',
      marginTop: 3
    }
  }), f))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22
    }
  }, /*#__PURE__*/React.createElement(Al_P, {
    variant: "info"
  }, "Do produktu do\u0142\u0105czamy dodatkowy akumulator gratis."))), /*#__PURE__*/React.createElement("aside", {
    style: {
      background: '#fff',
      boxShadow: 'var(--shadow-card)',
      padding: 22,
      position: 'sticky',
      top: 150
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(PrO_P, {
    amount: p.oldPrice
  }), /*#__PURE__*/React.createElement(PL_P, {
    variant: "sale",
    size: "small"
  }, "-1 500 z\u0142")), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '6px 0 4px'
    }
  }, /*#__PURE__*/React.createElement(Pr_P, {
    amount: p.price,
    size: "xxlarge",
    promotion: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--color-neutral-400)'
    }
  }, "Cena najni\u017Csza z 30 dni: 11 499 z\u0142"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(Btn_P, {
    variant: "primary",
    size: "xlarge",
    fluid: true,
    iconLeft: /*#__PURE__*/React.createElement("i", {
      className: "fa-solid fa-cart-shopping"
    }),
    onClick: () => onAdd(p)
  }, "Dodaj do koszyka"), /*#__PURE__*/React.createElement(Btn_P, {
    variant: "border-neutral",
    size: "large",
    fluid: true,
    iconLeft: /*#__PURE__*/React.createElement("i", {
      className: "fa-regular fa-heart"
    })
  }, "Do ulubionych")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20,
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--color-title)',
      marginBottom: 10
    }
  }, "Spos\xF3b dostawy"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(RLI_P, {
    name: "ship",
    defaultChecked: true,
    title: "Kurier DPD",
    description: "Jutro, je\u015Bli zam\xF3wisz w 4h",
    trailing: "15,99 z\u0142"
  }), /*#__PURE__*/React.createElement(RLI_P, {
    name: "ship",
    title: "Paczkomat InPost",
    description: "Pojutrze",
    trailing: "12,99 z\u0142"
  }), /*#__PURE__*/React.createElement(RLI_P, {
    name: "ship",
    title: "Odbi\xF3r w salonie",
    description: "Warszawa, Gda\u0144sk, Pozna\u0144",
    trailing: "0 z\u0142"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 13,
      color: 'var(--color-neutral-680)'
    }
  }, /*#__PURE__*/React.createElement(Tt_P, {
    content: "Ka\u017Cd\u0105 przesy\u0142k\u0119 starannie zabezpieczamy przed wysy\u0142k\u0105.",
    placement: "top",
    width: 220
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      cursor: 'help'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-shield-halved",
    style: {
      color: 'var(--color-secondary-650)'
    }
  }), " Bezpieczne pakowanie")), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-rotate-left"
  }), " 30 dni na zwrot")))));
}
window.ProductPage = ProductPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/ProductPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/StoreHeader.jsx
try { (() => {
// UI-kit header now delegates to the canonical DS Header component so the kit
// matches the real storefront chrome. Maps the header's nav destinations onto
// the kit's screen router.
const {
  Header: DSHeader
} = window.CyfroweDesignSystem_7dee56;
function StoreHeader({
  cartCount = 0,
  onNav
}) {
  function route(dest) {
    if (dest === 'home') return onNav('home');
    if (dest === 'cart') return onNav('listing');
    if (dest === 'promotions' || dest === 'listing') return onNav('listing');
    // 'login' etc. — stay on current screen in this mock
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50
    }
  }, /*#__PURE__*/React.createElement(DSHeader, {
    screen: "desktop",
    cartCount: cartCount || null,
    wishlistCount: 3,
    onNav: route
  }));
}
window.StoreHeader = StoreHeader;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/StoreHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/data.js
try { (() => {
// Shared fake catalogue for the Cyfrowe storefront UI kit.
function camImg(bodyColor, accent) {
  bodyColor = bodyColor || '#3a3a3a';
  accent = accent || '#d9d9d9';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="210" viewBox="0 0 280 210">
    <rect width="280" height="210" fill="#ffffff"/>
    <rect x="62" y="66" width="156" height="96" rx="12" fill="${bodyColor}"/>
    <rect x="150" y="50" width="46" height="22" rx="5" fill="${bodyColor}"/>
    <circle cx="140" cy="116" r="42" fill="#1f1f1f"/>
    <circle cx="140" cy="116" r="33" fill="${accent}"/>
    <circle cx="140" cy="116" r="20" fill="#2a2a2a"/>
    <circle cx="131" cy="107" r="6" fill="#5a5a5a"/>
    <rect x="74" y="78" width="20" height="9" rx="2" fill="#e23"/>
  </svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
const PRODUCTS = [{
  id: 1,
  name: 'Sony A7 IV body — aparat bezlusterkowy',
  brand: 'Sony',
  price: 10499,
  oldPrice: 11999,
  rating: 4.8,
  reviews: 128,
  labels: [{
    label: 'Cashback',
    variant: 'sale'
  }],
  availability: 'available',
  realization: 'Wysyłka w 24h',
  img: camImg('#2b2b2b', '#e08a3c')
}, {
  id: 2,
  name: 'Canon EOS R6 Mark II + RF 24-105mm f/4L',
  brand: 'Canon',
  price: 13299,
  rating: 5,
  reviews: 42,
  labels: [{
    label: 'Nowość',
    variant: 'new'
  }],
  availability: 'available',
  realization: 'Wysyłka w 24h',
  img: camImg('#1f1f1f', '#c0392b')
}, {
  id: 3,
  name: 'Nikon Z6 III body',
  brand: 'Nikon',
  price: 11199,
  oldPrice: 12499,
  rating: 4.7,
  reviews: 67,
  labels: [{
    label: 'Promocja',
    variant: 'sale'
  }],
  availability: 'to_order',
  realization: 'Na zamówienie 3-5 dni',
  img: camImg('#262626', '#f1c40f')
}, {
  id: 4,
  name: 'Fujifilm X-T5 body srebrny',
  brand: 'Fujifilm',
  price: 7799,
  rating: 4.9,
  reviews: 213,
  labels: [{
    label: 'Polecamy',
    variant: 'recommended'
  }],
  availability: 'available',
  realization: 'Wysyłka w 24h',
  img: camImg('#9a9a9a', '#34495e')
}, {
  id: 5,
  name: 'DJI Air 3S Fly More Combo',
  brand: 'DJI',
  price: 5499,
  oldPrice: 5999,
  rating: 4.6,
  reviews: 88,
  labels: [{
    label: 'Cashback',
    variant: 'sale'
  }],
  availability: 'available',
  realization: 'Wysyłka w 24h',
  img: camImg('#3a3a3a', '#7f8c8d')
}, {
  id: 6,
  name: 'Sigma 24-70mm f/2.8 DG DN Art Sony E',
  brand: 'Sigma',
  price: 4299,
  rating: 4.9,
  reviews: 156,
  labels: [],
  availability: 'available',
  realization: 'Wysyłka w 24h',
  img: camImg('#1a1a1a', '#2c3e50')
}, {
  id: 7,
  name: 'Profoto B10X Plus lampa błyskowa',
  brand: 'Profoto',
  price: 8999,
  rating: 4.8,
  reviews: 24,
  labels: [{
    label: 'Nowość',
    variant: 'new'
  }],
  availability: 'to_order',
  realization: 'Na zamówienie',
  img: camImg('#efefef', '#e74c3c')
}, {
  id: 8,
  name: 'Canon RF 50mm f/1.2L USM',
  brand: 'Canon',
  price: 9799,
  oldPrice: 10999,
  rating: 5,
  reviews: 312,
  labels: [{
    label: 'Bestseller',
    variant: 'recommended'
  }],
  availability: 'available',
  realization: 'Wysyłka w 24h',
  img: camImg('#202020', '#c0392b')
}];
window.CFK = {
  PRODUCTS,
  camImg
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Price = __ds_scope.Price;

__ds_ns.PriceOld = __ds_scope.PriceOld;

__ds_ns.PriceDiscount = __ds_scope.PriceDiscount;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.PromotionLabel = __ds_scope.PromotionLabel;

__ds_ns.Rating = __ds_scope.Rating;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.Spinner = __ds_scope.Spinner;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.CheckboxListItem = __ds_scope.CheckboxListItem;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.RadioListItem = __ds_scope.RadioListItem;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.TextField = __ds_scope.TextField;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.Header = __ds_scope.Header;

__ds_ns.Breadcrumbs = __ds_scope.Breadcrumbs;

__ds_ns.Link = __ds_scope.Link;

})();
