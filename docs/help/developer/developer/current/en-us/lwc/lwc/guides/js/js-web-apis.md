---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cf26f2d86a0dfac201e84feb37214940f0cf1d557cffe45dcf08d13de4f12f5
title: Web API Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js/js-web-apis.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-web-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fa4844c777efef4e080d4333c80aadd67bf9a2df16f5517a82e76f2a7f7fb35
products:
  - Salesforce Platform
---
# Web API Properties

Lightning web components reflect the properties of many Web APIs.

## `Element`

Lightning web components reflect these properties of the [`Element`](https://developer.mozilla.org/en-US/docs/Web/API/Element) interface.

`children`, `classList`, `className`, `firstElementChild`, `getAttribute`, `getAttributeNS`, `getBoundingClientRect`, `getElementsByClassName`, `getElementsByTagName`, `hasAttribute`, `id`, `lastElementChild`, `querySelector`, `querySelectorAll`, `removeAttribute`, `removeAttributeNS`, `setAttributeNS`, `setAttribute`, `shadowRoot`, `slot`

See [Shadow DOM](https://developer.salesforce.com/docs/platform/lwc/create/create-dom.md), [Access Elements the Component Owns](https://developer.salesforce.com/docs/platform/lwc/create/create-components-dom-work.md), and [Pass Markup into Slots](https://developer.salesforce.com/docs/platform/lwc/create/create-components-slots.md).

When Lightning Web Security is enabled in the Salesforce org, [setAttributeNS, setAttribute](https://developer.salesforce.com/docs/component-library/tools/lws-distortion-viewer#Element_setAttribute-family-apis), and [shadowRoot](https://developer.salesforce.com/docs/component-library/tools/lws-distortion-viewer#Element_shadowRoot-getter) are modified by distortions.

## `EventTarget`

Lightning web components reflect these properties of the [`EventTarget`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget) interface.

`addEventListener`, `dispatchEvent`, `removeEventListener`

See [Communicate with Events](https://developer.salesforce.com/docs/platform/lwc/events/events.md).

## `HTMLElement`

Lightning web components reflect these properties of the [`HTMLElement`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) interface.

`accessKeyLabel`, `contentEditable`, `dataset`, `dir`, `hidden`, `isContentEditable`, `lang`, `offsetHeight`, `offsetLeft`, `offsetParent`, `offsetTop`, `offsetWidth`, `title`

When Lightning Web Security is enabled in the Salesforce org, [dataset](https://developer.salesforce.com/docs/component-library/tools/lws-distortion-viewer#HTMLElement_dataset-getter) is modified by a distortion.

## `Node`

Lightning web components reflect these properties of the [`Node`](https://developer.mozilla.org/en-US/docs/Web/API/Node) interface.

`childNodes`, `firstChild`, `isConnected`, `lastChild`

See [Run Code When a Component Is Inserted or Removed from the DOM](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks-dom.md).

## WAI-ARIA States and Properties

Lightning web components reflect these [WAI-ARIA states and properties](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Techniques), such as `ariaLabel` and `ariaExpanded`. For example, access the `aria-label` attribute as `ariaLabel` in JavaScript.

The standard properties include:

`ariaActiveDescendant`, `ariaAtomic`, `ariaAutoComplete`, `ariaBusy`, `ariaChecked`, `ariaColCount`, `ariaColIndex`, `ariaColIndexText`, `ariaColSpan`, `ariaControls`, `ariaCurrent`, `ariaDescription`, `ariaDescribedBy`, `ariaDetails`, `ariaDisabled`, `ariaErrorMessage`, `ariaExpanded`, `ariaFlowTo`, `ariaHasPopup`, `ariaHidden`, `ariaInvalid`, `ariaKeyShortcuts`, `ariaLabel`, `ariaLabelledBy`, `ariaLevel`, `ariaLive`, `ariaModal`, `ariaMultiLine`, `ariaMultiSelectable`, `ariaOrientation`, `ariaPlaceholder`, `ariaOwns`, `ariaPosInSet`, `ariaPressed`, `ariaReadOnly`, `ariaRelevant`, `ariaRequired`, `ariaRoleDescription`, `ariaRowCount`, `ariaRowIndex`, `ariaRowIndexText`, `ariaRowSpan`, `ariaSelected`, `ariaSetSize`, `ariaSort`, `ariaValueMax`, `ariaValueMin`, `ariaValueNow`, `ariaValueText`, `ariaBrailleLabel`, `ariaBrailleRoleDescription`

See [ARIA attributes](https://developer.salesforce.com/docs/platform/lwc/create/create-components-accessibility-attributes.md#aria-attributes).

**note:** In LWC OSS v4.0.0, some of the standard WAI-ARIA properties are no longer included as a global polyfill. For more information, see [Deprecated ARIA reflected properties](https://lwc.dev/guide/accessibility#deprecated-aria-reflected-properties).

**See Also**

- [Reflect JavaScript Properties to HTML Attributes](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-html-attributes.md)
