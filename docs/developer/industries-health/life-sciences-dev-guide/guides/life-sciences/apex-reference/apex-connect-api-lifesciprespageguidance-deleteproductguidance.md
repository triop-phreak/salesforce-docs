---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 231af9cc67051ef9cf9568284636d8ecb265ec7f149a63117514b3e2b9231934
title: deletePresPageProductGuidance(pageProductInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-connect-api-lifesciprespageguidance-deleteproductguidance.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-lifesciprespageguidance-deleteproductguidance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6965e4715c283114f321f15e01d4526a64369ca6d65b7e44fdc42bb51793e337
products:
  - Life Sciences
---

# `deletePresPageProductGuidance(pageProductInput)`

Delete the association between a presentation page and products or guidances.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.GenericResponseOutputRepresentation deletePresPageProductGuidance(ConnectApi.PageProductInputRepresentation pageProductInput)`

## Parameters

- _pageProductInput_

    - : Type: [`ConnectApi.PageProductInputRepresentation`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-input-page-product-input.md)

      Input representation that contains the presentation page ID and a list of products and guidances to delete.

## Return Value

Type: [`ConnectApi.GenericResponseOutputRepresentation`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-output-generic-response-output.md)

## Example


```apex
ConnectApi.ProductContentInputRepresentation input = new ConnectApi.ProductContentInputRepresentation();
input.pageProducts = new List<ConnectApi.PresentationPageProductRepresentation>();
ConnectApi.PresentationPageProductRepresentation pageProduct = new ConnectApi.PresentationPageProductRepresentation();
pageProduct.id = 'pdf-page-name-1';
pageProduct.products = new List<ConnectApi.ProductGuidanceRepresentation>();
ConnectApi.ProductGuidanceRepresentation product = new ConnectApi.ProductGuidanceRepresentation();
product.productId = '1KeYH0000001j2m0AA';
product.guidanceIds = new List<String>();
product.guidanceIds.add('guidance-id-1');
product.guidanceIds.add('guidance-id-2');
pageProduct.products.add(product);
input.pageProducts.add(pageProduct);
System.debug(ConnectApi.LifeSciPresPageProductGuidance.deletePresPageProductGuidance(input));
```

