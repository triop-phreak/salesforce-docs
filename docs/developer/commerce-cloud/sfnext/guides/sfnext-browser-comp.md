---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68963669f367287091e62ff472b8b5228b79543423fcd61bcd6e4c77df058463
title: Browser Compatibility for Storefront Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-browser-comp.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-browser-comp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdd9a13c997adfbe3e0fc211a0e9aea599964660200511be0aa47c0688b26412
products:
  - B2C Commerce
---
# Browser Compatibility for Storefront Next

Check out the browsers that Storefront Next supports for various devices and desktops.

### Mobile Phones and Tablets

| Operating System | Browsers                                               |
| :--------------- | :----------------------------------------------------- |
| Android          | Last two major versions of Chrome and Samsung Internet |
| iOS              | Last two major versions of Chrome and Safari           |

### Desktops and Laptops

| Operating System | Browsers                                                |
| :--------------- | :------------------------------------------------------ |
| macOS and Linux  | Last two major versions of Safari, Firefox, and MS Edge |
| Windows          | Last two major versions of Chrome, Firefox, and MS Edge |

## Underlying Framework Browser Compatibility

Storefront Next's browser compatibility depends on its underlying frameworks: Vite and Tailwind CSS. These frameworks set the minimum baseline browser versions, which are often lower than what Storefront Next officially supports, which is the last two major versions of each browser. Storefront Next doesn't guarantee support for these baseline versions for older browsers, especially for browsers that are more than two years old. For reference, these are the baseline browser versions that are supported by Vite and TailwindCSS.

- Vite targets [Baseline](https://web-platform-dx.github.io/baseline/) widely available features. For details, see [Supported browsers](https://web-platform-dx.github.io/supported-browsers/) in the Vite documentation.
- TailwindCSS publishes its own supported browsers. For details, see the [Browser support](https://tailwindcss.com/docs/compatibility#browser-support) in the TailwindCSS documentation.
