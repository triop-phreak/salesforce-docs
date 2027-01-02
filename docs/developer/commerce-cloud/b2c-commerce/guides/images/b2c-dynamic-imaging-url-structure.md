---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10892637cb32a3c03cdadb4e3aba0f798c21cdb471f2d7b6db8afdfff439e7a5
title: URL Structure and Order of Operations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/images/b2c-dynamic-imaging-url-structure.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-url-structure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22cc9c79deea43732ecbba66d70b10cbd20e159ecb4a288c6a5370e5c4da0555
products:
  - B2C Commerce
---
# URL Structure and Order of Operations

B2C Commerce Dynamic Imaging Service image transformation requests use a `/dw/image/v2/` path and a query string. Dynamic Imaging Service applies those parameters in a fixed order.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm)

For transform types, parameter names, JavaScript transform objects, and validation details, use the [Supported Transformations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#which-transformations-are-supported) table. This page only explains path shape, order of operations, and how the output format relates to the URL.

## What Does the Transformation URL Path Look Like?

In B2C Commerce, transformed image URLs use the path segment `/dw/image/v2/` with the usual static content path, for example `on/demandware.static/...`. Build URLs with the `URLUtils` and `MediaFile` classes described in [How Do I Create an Image Transformation URL for B2C Commerce Images?](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#how-do-i-create-an-image-transformation-url-for-b2c-commerce-images).

## How Does the File Extension Set the Output Format?

In B2C Commerce, the file extension in the generated URL, for example `.webp` or `.avif`, selects the output format. The `sfrm` parameter, where needed, specifies the source image format. See the Format row in [Supported Transformations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#which-transformations-are-supported).

## In What Order Are Transformations Applied?

In B2C Commerce, when multiple transform types apply to a single request, Dynamic Imaging Service processes them in this order. If you combine crop and scale, plan the crop on the **original** source image. Dynamic Imaging Service applies the crop first and then scales the result, not the other way around.

1. Format (when specified)
2. Background color (`bgcolor`), to flatten transparency where used
3. Crop (`cx`, `cy`, `cw`, `ch`)
4. Resize / scale mode (`sw`, `sh`, `sm`)
5. Overlay (`ox`, `oy`, `oimg`)
6. Quality (`q`)
7. Metadata strip (`strip`)

Dynamic Imaging Service rejects requests with invalid parameters and returns `400 Bad Request`. For the full rules, see [Supported Transformations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#which-transformations-are-supported).

## What Causes a 400 Response?

In B2C Commerce, these request problems return 400 Bad Request.

- Duplicate parameters in the same URL (`?sw=100&sw=200`). Last value wins, which can mask logic errors.
- Empty values (`?sw=&sh=400`).
- Wrong delimiter, usually a stray `%` instead of `&`.
- Unencoded spaces or other reserved characters in an overlay URL.
- Incomplete crop or overlay parameter sets.
- Values outside the ranges in the [Supported Transformations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#which-transformations-are-supported) table, for example `sw=5`.

For file size, timeout, and caching, see [What Limits and Caching Rules Apply?](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#what-limits-and-caching-rules-apply) and [Dynamic Imaging Caching](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md#dynamic-imaging-caching). For failed requests, see [Troubleshooting and Migration](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-troubleshooting.md).

## See Also

- [Dynamic Imaging Service](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-dynamic-imaging-service.md)
