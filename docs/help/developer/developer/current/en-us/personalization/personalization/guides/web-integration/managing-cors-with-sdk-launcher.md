---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19a5f9c93027d741723db7324e01f2003fe14e78251a4530fcc881a40a269a9a
title: Manage CORS with the Salesforce Interactions SDK Launcher
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/web-integration/managing-cors-with-sdk-launcher.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/managing-cors-with-sdk-launcher.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29ee697362e0a0de2d1e0b2ca3b05f10b897e54769e8d56ff20d94d3cf49d16f
products:
  - Salesforce Personalization
---
# Manage CORS with the Salesforce Interactions SDK Launcher

The Salesforce Interactions SDK Launcher is a Google Chrome extension that supports launching the Marketing Cloud Personalization Visual Editor on any domain. You can install this extension from the [Chrome Web Store](https://chromewebstore.google.com/detail/salesforce-interactions-s/mhmpepeohaddbhkhecaldflljggicedf).

**warning:** If you have the legacy Evergage Visual Editor Chrome extension installed, you must **disable** it for the Salesforce Interactions SDK Launcher to work correctly.

## Required HTTP Header Configuration

### Content-Security-Policy

- The value of the [`default-src`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/default-src) directive must include `'https://cdn.evergage.com'`.
- If you're using [`media-src`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/media-src), [`script-src`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/script-src), [`img-src`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/img-src), or [`style-src`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/style-src) directives in place of [`default-src`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/default-src), then each directive must include `'https://cdn.evergage.com'` in their values.
- If the policy includes the [`frame-ancestors`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/frame-ancestors) directive, the value must include `'self'`. (Generally, if this directive is in use, its value is set to `none`, which prevents the Visual Editor from framing in your page.)

### X-Frame-Options

`X-Frame-Options` must be set to `SAMEORIGIN` which allows the page to be displayed within an `<iframe>`, provided that the parent/frame domains are of the same origin.

**note:** Some pages utilize other methods of blocking the loading of unknown resources. If your page restricts the loading of scripts or assets to specific domains in different ways, you must allowlist `https://cdn.evergage.com`.

## Chrome Settings

To ensure that the Salesforce Interactions SDK Launcher extension works correctly, check and configure the following extension and browser settings.

- Access `chrome://extensions` on Google Chrome
  - Select **Details** on the **Salesforce Interactions SDK Launcher** tile
  - Set **Set Access** to **On all site**
- Access `chrome://settings/cookies` on Google Chrome
  - Disable **Block third-party cookies**

## See Also

- _Salesforce Developers_: [Content Security Policies and Personalization JavaScript Beacon Directives](https://developer.salesforce.com/docs/marketing/personalization/guide/content-security-policies-javascript-beacon-directives.md)
- _External Link_: [MDN Web Docs: `Content-Security-Policy`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy)
