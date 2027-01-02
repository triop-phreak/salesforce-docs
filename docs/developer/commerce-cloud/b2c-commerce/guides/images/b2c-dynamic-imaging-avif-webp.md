---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50a4d1b0181585c2b9ce7a7c12ca8b9394de5dec01126a7ff36b52428c12f81d
title: AVIF and WebP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/images/b2c-dynamic-imaging-avif-webp.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-avif-webp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b858a0299d1a401947f6ed11323941f348f1ece026a374edb0c3f9ecf58ae1ff
products:
  - B2C Commerce
---
# AVIF and WebP

In B2C Commerce, load AVIF and WebP for smaller file sizes with modern browsers, and use JPEG (or PNG for lossless output or transparency) as a fallback.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm)

Output formats, quality, and the `URLUtils` and `MediaFile` rules are in [Dynamic Imaging Service](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md). The [Supported Transformations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#which-transformations-are-supported) table has the full format, extension, and quality details. This page describes when to use each format in markup and how `picture` and `source` elements reference Dynamic Imaging Service URLs.

## Which Image Format Should I Use?

In B2C Commerce, use these formats for storefront images.

| Format | Typical use | Notes |
| --- | --- | --- |
| AVIF | High-compression product photography when the browser supports it | Often the smallest. Support depends on the shopper browser and version. |
| WebP | Balanced size and support for modern clients | Wider support than AVIF. Still not universal on very old clients. |
| JPEG / PNG | Default, `img` fallbacks, or transparency through PNG | Align file extension in the URL with the format that you need. |

## How Do I Use the Picture Element?

In B2C Commerce, offer AVIF or WebP first, then a baseline image. The Dynamic Imaging Service URLs, including extensions and `sfrm` values, must follow [Supported Transformations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#which-transformations-are-supported) and your `URLUtils` or `MediaFile` calls. Example (Internet Store Markup Language (ISML)-agnostic) pattern:

```html
<picture>
  <source srcset="<your AVIF DIS URL>" type="image/avif" />
  <source srcset="<your WebP DIS URL>" type="image/webp" />
  <img src="<your JPEG DIS URL>" alt="..." />
</picture>
```

Generate each URL in script from the same view type or path, with `format` or a file extension and a transform object. Don't hard-code `sw=` strings in your HTML.

## Performance and Cache Hygiene

In B2C Commerce, keep transformation parameters stable and minimized. Identical logical sizes and parameters map to a single cache key, which can improve hit rates at the CDN. See [What Limits and Caching Rules Apply?](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#what-limits-and-caching-rules-apply) and [Dynamic Imaging Caching](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#dynamic-imaging-caching).

- Omit `q=80` when 80 is already the default in your usage, so the string doesn't carry an unnecessary `q`.
- Monitor image weight and 4xx rates. Spikes often correlate with a bad `oimg` value, invalid `sw=` / `sh=` pairs, or an overlay URL that isn't URL-encoded. See [Troubleshooting and Migration](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-troubleshooting.md).

## See Also

- [Dynamic Imaging Service](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md)
- [URL Structure and Order of Operations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-url-structure.md)
