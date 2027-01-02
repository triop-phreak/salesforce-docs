---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31aefc6de6ac41a958aa4cc2029d937073d757db74a110d10ea821e38c3a86e8
title: ExtendedCommerceDelivery Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-extendedcommercedelivery-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-extendedcommercedelivery-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f0ade1ebc0c4239de13990ac5186981fb67cdc5a2d1365d30d87d2e7be02f6f
products:
  - Salesforce Platform
---

# ExtendedCommerceDelivery Class

Access information about delivery estimation.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ExtendedCommerceDelivery Methods

This method is for `ExtendedCommerceDelivery`. It is static.

-   **[estimateDeliveryDate(estimateDeliveryDateInput, externalReference)](#estimatedeliverydateestimatedeliverydateinput-externalreference)**  


    Forecast an expected delivery date and time based on delivery estimation settings and the selected shipping carrier method. Provide information on when a package is expected to be shipped and delivered.


### `estimateDeliveryDate(estimateDeliveryDateInput, externalReference)`

Forecast an expected delivery date and time based on delivery estimation settings and the selected shipping carrier method. Provide information on when a package is expected to be shipped and delivered.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.EstimateDeliveryDateOutputRepresentation estimateDeliveryDate(ConnectApi.EstimateDeliveryDateInputRepresentation estimateDeliveryDateInput, String externalReference)`

#### Parameters

- _estimateDeliveryDateInput_

    - : Type: Datetime

      [ConnectApi.EstimateDeliveryDateInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-estimate-delivery-date.md)

      Estimated delivery date.

- _externalReference_

    - : Type: String

      Delivery estimation setup external reference ID.

#### Return Value

Type: [ConnectApi.EstimateDeliveryDateOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-estimate-delivery-date-output.md)

