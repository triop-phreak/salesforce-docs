---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3cd0cb3fd54d4569fa728ba68eb6f99e6d5f0641cab4201aded3e03d391ac18
title: Understand Clickjacking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/secure-coding/guides/secure-coding/security-clickjacking.md
canonical_url: https://developer.salesforce.com/docs/platform/secure-coding/guide/security-clickjacking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb22b8126555e228c0e057de6a8f39d868dbe9a340b7f2915a2a5c00ff27637f
products:
  - Security
---

# Understand Clickjacking

Clickjacking is a security vulnerability where an invisible iframe or layer overlays visible secure content. This vulnerability misguides users into clicking hidden elements that can potentially hijack their sessions and run unauthorized actions. Clickjacking can lead to data intrusion, unauthorized emails, changed credentials, or other malicious site-specific results. With clickjack protection, however, you can secure your site by controlling whether browsers allow frames pointing to your pages.

## Clickjacking Risks from CSS Positioning

In Lightning Web Components (LWC) and Aura components, improper use of CSS positioning introduces clickjacking risks. Because these components are reusable, they can appear on any page. A component that works on one page can obfuscate buttons, links, or forms on another page, leading to a security breach.

This vulnerability is often called Lightning: CSS Outside of Component and it arises because CSS defines the layout and stacking order across namespaces. To secure your components and prevent layout conflicts, don't use `position: absolute` or `position: fixed` within the CSS of externally exposed or shared components. Use absolute or fixed positioning only if:

-   The component isn’t exposed outside of the namespace.
-   The component's visibility is strictly limited to pages owned by the namespace.

## Manage Component CSS Scoping and Positioning

To avoid unintended interactions with other components, wrap component-specific CSS within the component's styling scope, and manage any positioning, stacking (`z-index`), or overlaying behavior through app-level layout controls.

```html
/* VULNERABLE: CSS in a globally exposed/shared LWC or Aura component */
.floating-action-menu {
    position: absolute; /* NOT ALLOWED on shared pages */
    top: 50px;
    left: 50px;
    z-index: 9999;
}

.sticky-banner {
    position: fixed; /* NOT ALLOWED on shared pages */
    bottom: 0;
    width: 100%;
}

```

## Identify Vulnerabilities

Review CSS for properties that could allow a component to overlay or intercept clicks intended for other components or page elements. Inspect component files for these specific layout indicators:

-   position: fixed
-   position: absolute
-   High z-index values that override the standard stacking context
-   Extensive negative margins or large padding offsets

For more guidance, see [Salesforce Help: Configure Clickjack Protection](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.security_clickjack_protection_configure.htm&type=5)

