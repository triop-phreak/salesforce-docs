---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6efc8965fc6aa0980e1b8c2bbd71db6279201a90419a739019b82dca885513e1
title: isbreak Element
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/isml/b2c-isbreak.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-isbreak.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e15cd8aabb9b0f5e5f1e55a3026a1ca1aec8aaddc6845611409c84df8f26f43c
products:
  - B2C Commerce
---
# isbreak Element

Terminate loops unconditionally.

## Syntax

```
<isbreak/>
```

## Purpose

`<isbreak>` can be used within a loop (defined by an `<isloop>` tag) to terminate a loop unconditionally. For more information on creating loops see \<[isloop](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-isloop.md)>. If `<isbreak>` is used in a nested loop, it terminates only the inner loop.

## Example

In this example, `<isbreak/>` terminates the loop after showing three product names; even if the products iterator contains more than three products.

```
<isset name="counter" value="${0}">
<isloop iterator="${pdict.Basket.product}" var="product" status="status">
  <isprint value="${product.name}"> <BR>
  <isif condition="${status.counter >= 3}">
    <isbreak/>
  </isif>
</isloop>
```
