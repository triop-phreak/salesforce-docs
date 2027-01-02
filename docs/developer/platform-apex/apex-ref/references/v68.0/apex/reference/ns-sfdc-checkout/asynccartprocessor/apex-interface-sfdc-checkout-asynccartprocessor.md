---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14acdb87136b67516527afed76c3eba986b45cd0ae908e287e9f9481edb66a39
title: AsyncCartProcessor Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfdc-checkout/asynccartprocessor/apex-interface-sfdc-checkout-asynccartprocessor.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-sfdc-checkout-asynccartprocessor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6987f8039cfbce5d2fc3c733e87f168a312fc85ac76ca59f3a43cfa3b3bbd826
products:
  - Salesforce Platform
---

# AsyncCartProcessor Interface

Use this interface to implement asynchronous integrations in B2B Commerce.

## Namespace

[Sfdc_Checkout](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfdc-checkout.md)

-   **[AsyncCartProcessor Methods](#asynccartprocessor-methods)**  

-   **[AsyncCartProcessor Example Implementation](#asynccartprocessor-example-implementation)**  


## AsyncCartProcessor Methods

The following are methods for `AsyncCartProcessor`.

-   **[startCartProcessAsync(integrationInfo, cartId)](#startcartprocessasyncintegrationinfo-cartid)**  


    The startCartProcessAsync method is called asynchronously by the integration framework. Calling this method begins cart processing for Commerce checkout.


### startCartProcessAsync(integrationInfo, cartId)

The startCartProcessAsync method is called asynchronously by the integration framework. Calling this method begins cart processing for Commerce checkout.

#### Signature

`public sfdc_checkout.IntegrationStatus startCartProcessAsync(sfdc_checkout.IntegrationInfo integrationInfo, Id cartId)`



#### Parameters

-   **_integrationInfo_**:

    Type: [IntegrationInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/integrationinfo/apex-class-sfdc-checkout-integrationinfo.md#integrationinfo-class)

    Provides values that B2B Commerce checkout APIs use to map requests to responses, necessary metadata, and context.

-   **_cartId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    ID of the WebCart object.


#### Return Value

Type: [IntegrationStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/integrationstatus.status/apex-enum-sfdc-checkout-integrationstatus.status.md)

Status of the current integration. Possible values are `SUCCESS` and `FAILED`.

## AsyncCartProcessor Example Implementation

This is an example implementation of the `sfdc_checkout.AsyncCartProcessor` interface.


```apex
global interface checkout_AsyncCartProcessor {
 
   //Integration for async processing
   IntegrationStatus startCartProcessAsync(
      IntegrationInfo integrationInfo,
      Id cartId);
}
```

AsyncCartProcessor is a base interface. There are four interfaces that extend it, including CartInventoryValidation, CartPriceCalculations, CartShippingCharges, and CartTaxCalculations. For more information about these interfaces, including code examples and test classes, see [Checkout Integrations](https://github.com/forcedotcom/b2b-commerce-on-lightning-quickstart/tree/master/examples/checkout/integrations).

