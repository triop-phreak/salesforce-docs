---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d7adcd7835ecf4757d99b875660faf38e77fbdc59ba755f281b96358b38e810
title: Anti-Patterns for Styling Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/css/create-components-css-antipatterns.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-antipatterns.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13420aa6607edac09b7589890743fd90e65f7e7b0ace3fe7000ea78ba21695d6
products:
  - Salesforce Platform
---
# Anti-Patterns for Styling Components

Here are some common mistakes developers make when styling Lightning web components. These techniques aren’t supported, and we hope it’s helpful to see some concrete examples so you can avoid them.

The most common anti-patterns are styling according to the rendered markup of Lightning base components and directly overriding SLDS classes and styles. Avoid querying elements using an exact class attribute string match.

## Anti-Pattern: Styling Rendered HTML of Base Components

When you check your browser console and see the rendered HTML of base components, it’s tempting to craft your CSS to target those elements and classes. However, Salesforce doesn’t support styling based on rendered output.

Salesforce needs the flexibility to redesign the internals of our components to improve performance, enhance functionality, and support accessibility. Therefore, you can’t assume that the component markup renders the same in each release. If you create styling based on such an assumption, the styling can break in the future. We document changes to the features and behavior of components, but don’t document changes to their internals.

**important:** Overriding base component styling isn't supported except when using [documented styling hooks](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-custom-properties.md).

Here’s a common mistake, replacing an SLDS class with one of your own.

```css
.myCustomClass .slds-class_name;
```

Let's say your company, Acme Widgets, uses the `lightning-combobox` base component in one of your custom components. You replace an SLDS class with one of Acme’s own because it's convenient, which is a common mistake. The component CSS targets the `.slds-combobox__input` selector.

```css
.acme-combobox_box .slds-combobox__input;
```

If Salesforce changes `lightning-combobox` to no longer use the `.slds-combobox__input` selector and it causes an adverse effect on Acme component styling, it’s up to you to fix your components’ styling.

See [Style Components with Lightning Design System](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-slds.md) for the supported ways to style components.

## Anti-Pattern: Overriding SLDS Classes

It’s simple enough to take an SLDS selector name and tweak it a little, but it’s not supported.

When you override properties for SLDS selectors, a future change in SLDS can cause unexpected results for your component styling. Lightning Design System continually improves and documents all changes in the [SLDS release notes](https://www.lightningdesignsystem.com/release-notes/).

Here are some examples of unsupported overrides.

```css
/* myButton.css */
/* Anti-pattern - Don't do this */
.slds-button_brand {
  background-color: purple;
}
```

```css
/* Don’t do this */
.slds-button {
  padding: 16px;
}
```

```css
/* Don’t do this */
.slds-scoped-notification {
  padding: var(--scoped-spacing);
}
```

Instead, use the techniques discussed in [Style Components with Lightning Design System](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-slds.md).

## Anti-Pattern: querySelector with Exact Attribute String Match

Extra whitespace in the `class` and `style` attributes isn't rendered. Update your JavaScript code that uses `class` or `style` attributes to ignore whitespace.

For example, if you have extra whitespace like this.

```html
<!-- myCmp.html -->
<div class="slds-var-m-around_medium  highlight   yellow">
  <div style=" color  :  red ! important  "></div>
</div>
```

The component is rendered without the extra whitespace.

```html
<!-- DOM rendering -->
<div class="slds-var-m-around_medium highlight yellow">
  <div style="color:  red !important"></div>
</div>
```

Revise your JavaScript code to use a selector that disregards whitespace.

```javascript
document.querySelector(".slds-var-m-around_medium.highlight.yellow");
```

Blank `class` and `style` attributes are also removed. For example:

```html
<!-- myCmp.html -->
<div class="">Content here</div>
<div style=" ">Content here</div>
```

The component is rendered without the blank attributes.

```html
<!-- DOM rendering -->
<div>Content here</div>
<div>Content here</div>
```

## Anti-Pattern: Relying On Generated CSS Scope Tokens

To scope CSS within a component, LWC automatically adds attributes and classes to DOM elements. These attributes and classes are internal implementation details that can change at any time.

```html
<c-cmp c-cmp_cmp-host>
  <span c-cmp_cmp></span>
</c-cmp>
```

While it can be easy to use generated CSS scope tokens that resemble the component names, your code can break if you rely on the internals of components you don't own. For performance reasons, LWC generates an obfuscated string for CSS scope tokens with the format `lwc-hashstring`, where `hashstring` is a unique alphanumerical string.

```html
<c-cmp lwc-2s44vctlls4-host>
  <span lwc-2s44vctlls4></span>
</c-cmp>
```

Obfuscated strings for CSS scope tokens affect _your_ custom components only when you use LWC API version 59.0 or later. However, this behavior affects all Salesforce-authored components in Lightning Experience and Experience Builder sites, such as the components that are rendered on record pages or list views, and base components.

Don't rely on internal attributes and classes in your code or tests using `this.template.querySelector()`, because internal implementation can change at any time. Instead of using `this.template.querySelector()`, you can also use [template refs (`lwc:ref`)](https://developer.salesforce.com/docs/platform/lwc/create-components-dom-work.md).

**See Also**

- [LWC API Versioning](https://developer.salesforce.com/docs/platform/get-started/get-started-api-versioning.md)
- [Synthetic Shadow](https://developer.salesforce.com/docs/platform/lwc/create-dom-synthetic.md)
