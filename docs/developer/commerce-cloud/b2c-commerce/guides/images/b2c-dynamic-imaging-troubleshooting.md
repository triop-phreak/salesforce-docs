---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f1d25680a4dcb237f58f304cfff716e76512c6f386ed7ced142f4ef940a17af
title: Troubleshooting and Migration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/images/b2c-dynamic-imaging-troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc4ef0edc958492cdc0e5e19937b533dc7389ae1ca9eb68f2403e5401c444470
products:
  - B2C Commerce
---
# Troubleshooting and Migration

When a B2C Commerce Dynamic Imaging Service image URL fails, times out, or looks wrong, check the source file, the full URL, and the limits in [Dynamic Imaging Service](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md).

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm)

Also use this guidance to migrate from other hostnames and external digital asset management (DAM) services.

File size, timeout, Content Delivery Network (CDN) and non-CDN behavior, and 4xx or 408 responses are documented under [What Limits and Caching Rules Apply?](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#what-limits-and-caching-rules-apply) and [Dynamic Imaging Caching](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#dynamic-imaging-caching). Use this topic for troubleshooting steps. The numeric limits stay in that topic.

## How Do I Troubleshoot a Broken, Slow, or Missing Image?

In B2C Commerce, start with the image URL the storefront requested.

- In the browser, copy the full `img` `src` URL and open it in a new tab. If a transform is expected and you don't see `/dw/image/v2/` in the path, the template may point to the static file or a host that does not use the Dynamic Imaging Service. Use `URLUtils` and `MediaFile` as described in [How Do I Create an Image Transformation URL for B2C Commerce Images?](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#how-do-i-create-an-image-transformation-url-for-b2c-commerce-images).
- If the HTTP status is 4xx on the image request, recheck the parameter rules in [URL Structure and Order of Operations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-url-structure.md) and the [Supported Transformations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#which-transformations-are-supported) table. Common causes: a duplicate `?` in the query string, empty `sw=` or `sh=` values, an incomplete set of crop or overlay parameters, out-of-range values, or an `oimg` that fails the length, encoding, or host rules in the [Supported Transformations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#which-transformations-are-supported) table.
- If the source file is missing for a view type, update the image assignment in [Assign Images to Products](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_images.htm&type=5), not only the transform query.

## Slowness or Timeouts

In B2C Commerce, a slow image is often a cold cache or a transform that is too expensive.

- The first cold request can be slower. After the CDN cache is warm, repeat loads should be faster. See [Dynamic Imaging Caching](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#dynamic-imaging-caching).
- Oversize files and heavy transforms, for example upscaling a large animated GIF, can hit the timeout in [What Limits and Caching Rules Apply?](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#what-limits-and-caching-rules-apply). See file size and timeout in [What Limits and Caching Rules Apply?](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#what-limits-and-caching-rules-apply). Reduce source complexity or transform cost first.
- In nonproduction environments, Firefox Tracking Protection can block some first fetches. See the browser note in [What Limits and Caching Rules Apply?](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#what-limits-and-caching-rules-apply).

## How Do I Migrate from Another Image Host?

In B2C Commerce, use this section to migrate from an external digital asset management (DAM) service, for example Adobe Scene7.

When you replace a historic infrastructure or vendor CDN hostname, don't hand-edit a new edge host without an approved pattern from your program. Regenerate correct URLs with `URLUtils` and `MediaFile`, or from a community helper for your vanity storefront domain, as described in [Community Product Image Wrapper](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-community-wrapper.md).

This mapping is rough. Verify every parameter in [Which Transformations Are Supported?](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#which-transformations-are-supported). Adobe Scene7 is one example. Use this mapping when an external DAM service uses this kind of query string.

| Typical Scene7-style | Typical Dynamic Imaging Service direction |
| --- | --- |
| `wid=400` | `scaleWidth` / `sw=400` in your transform or query. |
| `hei=400` | `scaleHeight` / `sh=400`. |
| `fmt=jpeg` or `fmt=png` | Output file extension and, when needed, `format` / `sfrm`, as in the Format row of [Supported Transformations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#which-transformations-are-supported). |
| `qlt=80` | `quality` / `q=80`, or omit `q` when you keep the default of 80. |
| Padding or extend (vendor-specific) | Use `cx`, `cy`, `cw`, and `ch`, then `sw` / `sh`, in the fixed order in [URL Structure and Order of Operations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-url-structure.md). |

## DAM and Bulk Migration

For a third-party digital asset manager (DAM), export a large master image, upload it to the correct B2C Commerce library and view type for your feed, run your import and replication jobs, and then point the storefront at URL generation through `URLUtils` and `MediaFile`, or a community helper. Stop deep-linking the old vendor CDN after cutover.

When you open a case with Salesforce Support, include a full repro URL (path and query), realm and site context, the expected and observed HTTP status or bytes, and what you already tried from this topic.

## See Also

- [Dynamic Imaging Service](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md)
- [URL Structure and Order of Operations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-url-structure.md)
- [Assign Images to Products](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_images.htm&type=5)
