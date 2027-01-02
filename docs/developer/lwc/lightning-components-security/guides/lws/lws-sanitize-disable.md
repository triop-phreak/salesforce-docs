---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 130e947d0410ea8e97678751ec0b5f8fe83af4cd92ded0d75f78b82bcbabf64b
title: Disable Sanitization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/lws/lws-sanitize-disable.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-sanitize-disable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f77624b282c0d179e35cb80ccb6e2933f5559fd9a33b2736f401488e3b4f6c5b
products:
  - Security
---
# Disable Sanitization

By default, the [`aura:unescapedHTML`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-unescaped-html.html) component sanitizes HTML content when Lightning Web Security is enabled in your org. This sanitization allows [safe HTML tags](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-sanitize-html.md) and removes other dangerous elements and attributes.

When you disable sanitization in your org, `aura:unescapedHTML` renders all HTML content without modification, including tags that sanitization normally removes for security reasons.

**warning:** Disabling sanitization can expose your org to cross-site scripting (XSS) vulnerabilities if you render untrusted content. Only disable sanitization if you have a specific requirement and understand the security implications.

To disable sanitization when you use `aura:unescapedHTML`:

1.  From Setup, enter `Session` in the Quick Find box, and then select **Session Settings**.
2.  In the Lightning Web Security section, select the **Disable sanitization in aura:unescapedHtml component** option.
3.  Save your changes.

## Examples of Unsafe Tags When Sanitization is Disabled

When sanitization is enabled (default), `aura:unescapedHTML` removes unsafe elements and attributes.

When you disable sanitization, certain attack vectors become possible and can potentially expose your org to XSS vulnerabilities. Content Security Policy (CSP) provides some protection but it isn't sufficient to prevent all XSS attacks.

### Script Tags

- Scripts that run directly in `script` tags
- Scripts that are embedded in iframe `srcdoc` attributes
- Base64-encoded scripts in `iframe` data URIs
- Blob URLs that contain runnable JavaScript

### Event Handlers

- Image error handlers that run when images fail to load
- SVG `onload` events that fire when SVG elements render
- Input `onfocus` events that fire automatically with `autofocus`
- Mouse events that trigger when users hover over elements
- Details elements with `toggle` events that fire when disclosure widgets are opened
- Video and audio error handlers that run when media fails to load
- Marquee `onstart` events that fire when animations begin

### JavaScript Protocols

- Anchor tags that use the `javascript:` protocol in `href` attributes
- Iframes that use the `javascript:` protocol in `src` attributes
- Object elements that use the `javascript:` protocol in `data-*` attributes
- Meta elements with the `http-equiv` tag set to `refresh` and redirect to `javascript:` URLs

### Iframe Usage

- Iframe `onload` events that run in the parent context when frames load
- Nested iframes that attempt to bypass simple content filters
- Iframe target injection where named iframes are targets
- SVG elements with event handlers that are embedded inside iframes

### Style and CSS

- Style tags that attempt to run JavaScript through URL expressions
- Hidden iframes that use CSS to conceal malicious content from users

### Obfuscation Techniques

- HTML entity encoding that obfuscates `javascript:` protocols and bypasses detection
- Polyglot or malformed tags that browsers attempt to fix during parsing
- XML or XSLT content that embeds scripts via stylesheets
- PostMessage injection that uses cross-frame communication to run code

**warning:** These attack vectors are blocked when sanitization is enabled. Disabling sanitization makes your application vulnerable to XSS attacks if your component renders untrusted content.

## When to Disable Sanitization

Consider disabling sanitization only when:

- You want to render complex HTML that includes interactive elements or embedded scripts
- The HTML content comes from trusted sources that you fully control
- You have implemented security measures to validate and sanitize content before rendering
- Your use case requires functionality that's blocked by sanitization

**See Also**

- [HTML Allowlist for LWS](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-sanitize-html.md)
- [SVG Allowlist for LWS](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-sanitize-svg.md)
- [How LWS Sanitizes Static Resources in SVG Elements](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-sanitize-svg-static-resource.md)
