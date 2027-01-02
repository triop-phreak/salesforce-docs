---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8c663aa012357d908b8203687c3512dd369ed06c6d4966531d82bb47e6e342a
title: Synthetic Shadow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-dom-synthetic.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-dom-synthetic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f34ea93aca56a46ea78adeb1eb81dad8d11a2a4936c179417c257d8368dbf523
products:
  - Salesforce Platform
---
# Synthetic Shadow

Synthetic shadow is a [polyfill](https://www.npmjs.com/package/@lwc/synthetic-shadow) that mimics native shadow DOM behavior. Salesforce maintains the polyfill to support backwards compatibility for legacy browsers. Currently, Lightning Experience and Experience Builder sites use synthetic shadow by default. It's also available in LWC OSS as an import or in [Lightning Web Runtime](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-configure-project.html?q=shadow) as a configuration option.

**note:** All browsers supported by Lightning Experience provide native shadow support, so the synthetic shadow polyfill is no longer necessary. Salesforce is committed to migrating from synthetic shadow to native shadow via the use of [mixed shadow mode (beta)](https://developer.salesforce.com/docs/platform/lwc/guide/create-mixed-shadow.md).

## Component Rendering in Synthetic Shadow

When you render a component in synthetic shadow, LWC appends an attribute to mimic native shadow behavior. Let's say you have a custom component `c-hello-input` with several `lightning-input` components. Here's how it renders in the DOM.

```html
<c-hello-input lwc-66unc5l95ad-host>
  <lightning-input class="slds-form-element" lwc-66unc5l95ad-host> ... </lightning-input>
  <lightning-input class="slds-form-element" lwc-66unc5l95ad-host> ... </lightning-input>
</c-hello-input>
```

LWC generates the `lwc-66unc5l95ad-host` attribute as an obfuscated string on `lightning-input` to scope CSS within the component, which mimics native shadow DOM behavior. For example, if you provide styling for `lightning-input`, the CSS scope token is appended to the element at runtime.

**note:** Don't rely on these attributes, as they are an internal implementation that can change anytime. See [Anti-Patterns for Styling Components](https://developer.salesforce.com/docs/platform/lwc/guide/css/create-components-css-antipatterns.md).

For custom components in [LWC API version 58.0](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-api-versioning.md) and earlier, the CSS looks like this at runtime.

```css
lightning-input[c-helloInput_helloInput] {
  border: 1px solid red;
}
```

For custom components in LWC API version 59.0 and later, the CSS looks like this at runtime.

```css
lightning-input[lwc-66unc5l95ad-host] {
  border: 1px solid red;
}
```

## Component Styling in Synthetic Shadow

Component styling in synthetic shadow is generally similar to the styling in native shadow DOM. See [Style Components with CSS Stylesheets](https://developer.salesforce.com/docs/platform/lwc/guide/css/create-components-css.md).

In synthetic shadow, your component styles are implemented at the global document level, but using attributes to scope the styles. LWC appends your style in the format `<style> type="text/css">div[lwc-66unc5l95ad-host] { border: 1px solid red }</style>` to the `<head>` element in the DOM. In native shadow DOM, the styles remain in your component.

In synthetic shadow, a shared stylesheet at the top level of your document can style all components on a page. For example, SLDS styling is available to all components on a page in Lightning Experience without getting loaded on each component.

To import your CSS via a static resource and apply the styles globally in synthetic shadow, [use `loadstyle` from `lightning/platformResourceLoader`](https://developer.salesforce.com/docs/platform/lwc/js/js-third-party-library.md). The runtime behavior is similar to SLDS in Lightning Experience as SLDS isn't scoped to your component.

To use styles that are scoped to your component, use the component's `.css` file or import the CSS module [using `@import`](https://developer.salesforce.com/docs/platform/lwc/guide/css/create-components-css-share.md).

## Cascading Order for Component Styles

In synthetic shadow, the following order applies for selector specificity starting with highest first.

- CSS defined in component CSS file (scoped)
- CSS imported using @import (scoped)
- CSS imported with `loadStyle` (global)

**See Also**

- [Style Components with CSS Stylesheets](https://developer.salesforce.com/docs/platform/lwc/guide/css/create-components-css.md)
- [Run-time Differences on the Salesforce Platform](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-oss.md#run-time-differences-on-the-salesforce-platform)
- [Build Components in Mixed Shadow Mode (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/create-mixed-shadow.md)
