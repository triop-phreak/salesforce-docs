---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 471485c574664fc11f54aa0d8545d8b19ec0eaeeeb691ba27f5f5d05e6ec13e8
title: createPresPageProductGuidance(pageProductInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-connect-api-lifesciprespageguidance-createproductguidance.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-lifesciprespageguidance-createproductguidance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7f35357e33626f6bcc972025d0958b9d8ada45eb6662767d5d6743c31d248bf
products:
  - Life Sciences
---

# `createPresPageProductGuidance(pageProductInput)`

Create a new association between products and guidance with a presentation page.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.GenericResponseOutputRepresentation createPresPageProductGuidance(ConnectApi.PageProductInputRepresentation pageProductInput)`

## Parameters

- _pageProductInput_

    - : Type: [`ConnectApi.PageProductInputRepresentation`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-input-page-product-input.md)

      Input representation that contains the presentation page ID and a list of associated products and guidances.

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
System.debug(ConnectApi.LifeSciPresPageProductGuidance.createPresPageProductGuidance(input));
```

