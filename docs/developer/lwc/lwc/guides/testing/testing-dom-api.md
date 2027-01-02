---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82ffbe91cd7aa5be5ea14fac62fcbb1388696ab233e31e45be6173ec2f956a4e
title: DOM Inspection Tests Are Subject to Change
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/testing/testing-dom-api.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/testing-dom-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ad86910e9e3532db645fac849aec7b46f70bc7d4742447f98e3855b7bb931ec
products:
  - Salesforce Platform
---
# DOM Inspection Tests Are Subject to Change

The content and structure of HTML, CSS, and the DOM in Lightning Experience can change at any time and can’t be considered a stable API. UI tests that use tools like Selenium WebDriver to reach into component internals require your ongoing maintenance.

Salesforce has never guaranteed backward-compatible HTML, CSS, or DOM. We’re calling out the fragility of these tests due to changes as Lightning Experience continues to evolve with modern web standards. We understand the value that you gain from automated UI testing, and the maintenance burden this puts on you.

Lightning web components are based on the Web Components standard. This standard includes [Shadow DOM](https://developer.salesforce.com/docs/platform/lwc/create/create-dom.md), which hides a component's markup, style, and behavior from other components. This encapsulation poses challenges for UI tests, especially tests that rely on globally searching the DOM or reaching into the internals of custom elements.

The `shadowRoot` property encapsulates an element's DOM subtree. This `shadowRoot` is represented as a `DocumentFragment` in the DOM. Elements inside this DOM subtree are not available by traditional DOM querying methods. Elements that are rendered by Lightning web components contain this new `shadowRoot` property, and these elements are hidden from normal DOM queries.

We recommend using Jest to unit test individual Lightning web components.

Use UI testing tools like Selenium WebDriver only for end-to-end testing.

## Jest Tests

To write unit tests for Lightning web components, use [sfdx-lwc-jest](https://developer.salesforce.com/docs/platform/lwc/guide/testing.md).

In a Jest test context, code can use the `shadowRoot` property of the element under test to access the shadow tree. The `shadowRoot` property encapsulates an element’s shadow tree.

This code accesses the `<div>` in the shadow tree of the `<lightning-lwc-parent>` component in the Example section.

```javascript
const element = createElement("c-lightning-lwc-parent", { is: LightningLwcParent });
document.body.appendChild(element);
const div = element.shadowRoot.querySelector(".in-the-shadow");
```

For more information, see [Write Jest Tests](https://developer.salesforce.com/docs/platform/lwc/guide/unit-testing-using-jest-create-tests.md).

## Selenium WebDriver Tests

For end-to-end UI tests, adapt your existing tests for Shadow DOM use. Adapting your tests varies by tool, and strategies are rapidly evolving.
To look for an element inside a Lightning web component’s shadow tree, execute JavaScript on the client to query off the component’s `shadowRoot` property. For more information, see [Selenium.dev: WebDriver](https://www.selenium.dev/documentation/webdriver/).

**note:** In Chrome or Firefox Developer Tools, you see a `#shadow-root` document fragment when inspecting the DOM. This document fragment is the top node of a component’s shadow tree. However, if you look at a Lightning web component in Chrome Developer Tools, you don’t see the `#shadow-root` because LWC uses a shadow DOM polyfill, also known as [synthetic shadow](https://developer.salesforce.com/docs/platform/lwc/create/create-dom-synthetic.md). Salesforce supports some browsers that don’t implement the Shadow DOM web standard. The polyfill provides a shadow DOM in these browsers. To find Lightning web components on the page, look for element names that contain a hyphen. Select the element and run `$0.shadowRoot` in the Console. A Lightning web component returns `#document-fragment`.
