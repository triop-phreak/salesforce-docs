---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0741e3e5ce206fdcf7444da1d7e767bb7f7293ae207c7c6fbd9ef491036a234f
title: Use Third-Party Web Components in LWC
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-use-third-party-components.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-use-third-party-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2352b39573ce16ab5ac579ba774a06c6f0ce30f4339c0b8b6472262890c23b94
products:
  - Salesforce Platform
---
# Use Third-Party Web Components in LWC

Use third-party web components in an LWC app. Third-party web components render as native web components in LWC templates. Although you can use third-party web components in an LWC template file using an iframe or `lwc:dom="manual"`, we recommend rendering the third-party web component as native web components in your LWC templates using `lwc:external`.

**note:** Salesforce doesn't provide support for third-party web components. Documentation and examples that demonstrate using a third-party web component don't constitute an endorsement of the third-party web component. We recommend that you check the third-party web component documentation for usage information.

Third-party web components can be of various JavaScript frameworks or [those written in pure vanilla JS](https://developer.mozilla.org/en-US/docs/Web/Web_Components). The [MDN web components](https://github.com/mdn/web-components-examples/) are examples of third-party web components that you can use with the LWC framework. Similarly, [webcomponents.org](https://www.webcomponents.org/) provides a collection of web components that are based on custom elements and shadow DOM standards.

If you're working with third-party JavaScript libraries, see [Use Third-Party JavaScript Libraries](https://developer.salesforce.com/docs/platform/lwc/js/js-third-party-library.md) instead.

## Implement Third-Party Web Components

Before you use a third-party web component, we recommend that you check AppExchange for third-party LWC apps or components and [install a managed package](https://developer.salesforce.com/docs/platform/lwc/use/use-packaging-lwc.md) with your desired functionality. Alternatively, check if a [base component](https://developer.salesforce.com/docs/platform/lightning-component-reference/) is suitable for your requirements.

To use non-LWC third-party web components, follow one of these solutions.

- Upload the files as a static resource and load the component using the `loadScript` method from the `lightning/platformResourceLoader` module. You can upload up to 5 MB per static resource. An org can have up to 250 MB of static resources.
- Add a third-party web component as an LWC module with a `.js-meta.xml` configuration file. A [component's JavaScript file](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-javascript.md) can have a maximum file size of 1 MB (1,000,000 bytes).
- Define and register the native web component directly.

## Example: Upload a Web Component as a Static Resource

The third-party web component in this example is similar to the [`lightning-relative-date-time` base component](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-relative-date-time). Check if a base component meets your requirements before using a third-party web component.

This example uses the [`time-elements` JavaScript file](https://unpkg.com/browse/time-elements@3.0.0/dist/time-elements-legacy.js), which is available as an IIFE.

`time-elements` provides several web components - `local-time`, `relative-time`, `time-ago`, and `time-until`.

Before you can use any of these web components, [upload the JavaScript file as a static resource](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources_create.htm) in your org. In this example, the name of the static resource is `timeElements`.


```html
<!--externalExample.html-->
<template>
  <p>
    Relative time (auto-updated every minute):
    <relative-time datetime={date} lwc:external></relative-time>
  </p>
</template>
```

[Import the static resource](https://developer.salesforce.com/docs/platform/lwc/js/js-third-party-library.md) using the `loadScript` function from `lightning/platformResourceLoader`. When the script is loaded, you can initialize the properties for the component.

```javascript
//externalExample.js
import { LightningElement } from "lwc";
import { loadScript } from "lightning/platformResourceLoader";
import timeElements from "@salesforce/resourceUrl/timeElements";

export default class extends LightningElement {
  isCmpInitialized = false;
  error;
  date;

  async renderedCallback() {
    if (this.isCmpInitialized) {
      return;
    }
    this.isCmpInitialized = true;

    try {
      await loadScript(this, timeElements);
      this.initializeComponent();
    } catch (error) {
      this.error = error;
    }
  }
  initializeComponent() {
    this.date = new Date();
  }
}
```

## Example: Add a Web Component as an LWC Module

**tip:** The third-party web component in this example is similar to the [`lightning-helptext` base component](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-helptext). Check if a base component meets your requirements before using a third-party web component.

This example uses the [popup-info component from MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#autonomous_custom_elements). To add the component as an LWC module, create a Lightning web component in the `force-app/main/default/lwc` folder. Let's name it `popupInfo`.

In your template, include the `lwc:external` directive on the `popup-info` element.


```html
<!-- popupInfo.html -->
<template>
  <popup-info
    lwc:external
    img={logo}
    data-text="Here's some popup text for your logo'"
  ></popup-info>
</template>
```

In your JavaScript file, create a shadow root and define your element. This example uses a `trailheadLogo` static resource on which the `popup-info` attaches. It also replaces the `"img/default.png"` image path with `{$logo}`, which references the logo that's uploaded as a static resource. For more information on custom element syntax, see [Work with Custom Elements](https://developer.salesforce.com/docs/platform/lwc/guide/create-use-custom-elements.md).

```javascript
//popupInfo.js
import { LightningElement } from "lwc";
import trailheadLogo from "@salesforce/resourceUrl/trailhead_logo";

// Create a class for the element
class PopUpInfo extends HTMLElement {
  constructor() {
    // Always call super first in constructor
    super();

    // Create a shadow root
    this.shadow = this.attachShadow({ mode: "closed" });
  }

  connectedCallback() {
    // Create spans
    const wrapper = document.createElement("span");
    wrapper.setAttribute("class", "wrapper");

    const icon = document.createElement("span");
    icon.setAttribute("id", "test");
    icon.setAttribute("class", "icon");
    icon.setAttribute("tabindex", 0);

    const info = document.createElement("span");
    info.setAttribute("class", "info");

    // Take attribute content and put it inside the info span
    const text = this.getAttribute("data-text");
    info.textContent = text;

    // Insert icon
    const img = document.createElement("img");
    img.src = this.hasAttribute("img") ? this.getAttribute("img") : `{$logo}`;
    icon.appendChild(img);

    // Create some CSS to apply to the shadow dom
    const style = document.createElement("style");

    style.textContent = `
      .wrapper {
        position: relative;
      }
      .info {
        font-size: 0.8rem;
        width: 200px;
        display: inline-block;
        border: 1px solid black;
        padding: 10px;
        background: white;
        border-radius: 10px;
        opacity: 0;
        transition: 0.6s all;
        position: absolute;
        bottom: 20px;
        left: 10px;
        z-index: 3;
      }
      img {
        width: 1.2rem;
      }
      .icon:hover + .info, .icon:focus + .info {
        opacity: 1;
      }
    `;

    // Attach the created elements to the shadow dom
    this.shadow.appendChild(style);
    this.shadow.appendChild(wrapper);
    wrapper.appendChild(icon);
    wrapper.appendChild(info);
  }
}

// Register the new element
customElements.define("popup-info", PopUpInfo);

export default class PopupInfo extends LightningElement {
  logo = trailheadLogo;
}
```

While we don't recommend using JavaScript manipulating the DOM, some third-party web components manipulate the DOM using Web APIs like `appendChild` and `removeChild`. For an alternative way to interact with a third-party web component using template directives, see [Example: Generate a Square with Random Attributes](https://developer.salesforce.com/docs/platform/lwc/guide/create-use-custom-elements.md#example-generate-a-square-with-random-attributes).

## Known Issues

Be aware of several known issues.

- `loadScript` doesn't currently support [ECMAScript Modules (ESM)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules). For example, `<script type="module">` isn't supported. Import third-party web components using pre-bundled JavaScript files with custom elements in a legacy format such as [IIFE (Immediately-Invoked Function Expression)](https://developer.mozilla.org/en-US/docs/Glossary/IIFE) or [UMD (Universal Module Definition)](https://github.com/umdjs/umd).
- Third-party web components with npm and other dependencies or those that require compilation and bundling aren't supported. LWC doesn't currently support importing from npm.
- Third-party web components that reference an element by ID aren't supported in shadow DOM. For example, if the component uses `document.getElementById('some-id')`, LWC can't access the global HTML document. Use [template refs](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-dom-work.md) where possible.
- Experience Builder sites don't currently support third-party web components when Lightning Web Security (LWS) is enabled.
- LWS doesn't currently support [customized built-in elements](https://html.spec.whatwg.org/multipage/custom-elements.html#customized-built-in-element) using the `extends` option. Customized built-in elements are also not supported in [WebKit browsers such as Safari](https://bugs.webkit.org/show_bug.cgi?id=182671). To learn more about what you can do in a class that extends `HTMLElement`, see [HTML Spec: Custom Elements](https://html.spec.whatwg.org/multipage/custom-elements.html#custom-elements).

## Usage Guidelines

Follow these guidelines when working with third-party web components.

- Pass data to a third-party web component using an attribute, property, or the `lwc:spread` directive. When passing data to the web component, LWC sets the data as attributes by default, and sets properties only if they exist.
- Pass markup to a slot in a third-party web component similar to passing markup to a slot in a Lightning web component. Slotting for synthetic shadow isn’t supported in third-party web components.
- LWC templates support root `<template>` tags only. If the third-party component requires a nested `<template>` tag, use `document.createElement('template')` in your JavaScript file instead.
- Declarative event bindings in the LWC template can use lowercase event names only. If the third-party web component uses non-lowercase characters or a hyphen in an event name, add the event listener programmatically using `addEventListener()`.
- Observe attribute changes after a third-party web component is rendered by using `observedAttributes()` and `attributeChangedCallback()`.
- `lwc:external` doesn't support [dynamic component creation](https://developer.salesforce.com/docs/platform/lwc/js/js-dynamic-components.md). Custom elements are rendered similarly to a Lightning web component and native HTML elements.
- Registering your custom element before being rendered or after being rendered makes no difference to whether the element is upgraded successfully. When the element is upgraded, the custom element that's registered before being rendered receives a dynamic value but the custom element that's registered after being rendered doesn't receive it.

For more information, see [Pass Data to a Custom Element](https://developer.salesforce.com/docs/platform/lwc/guide/create-use-third-party-pass-data.md).

**See Also**

- [Lightning Web Security FAQ](https://help.salesforce.com/s/articleView?id=000392327&type=1)
- [Salesforce Developers' Blog: What ISV Partners Need to Know About Lightning Web Security](https://developer.salesforce.com/blogs/2022/12/what-isv-partners-need-to-know-about-lightning-web-security)
- [MDN Web Docs: Using shadow DOM](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)
- [HTML Specification: Upgrading elements after their creation](https://html.spec.whatwg.org/multipage/custom-elements.html#custom-elements-upgrades-examples)
