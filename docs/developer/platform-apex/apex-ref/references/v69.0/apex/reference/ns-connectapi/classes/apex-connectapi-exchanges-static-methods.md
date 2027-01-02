---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c915cff30c04d0ce3d1efb37502d1665037543a00cdf4cfbe006d5e6d6c86a8c
title: Exchanges Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-exchanges-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-exchanges-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d0bec26c35513c4bd6c35ee81c261720a3c4fb7c26001737f223c620c3d3212
products:
  - Salesforce Platform
---

# Exchanges Class

Preview and submit cart to exchange orders.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Exchanges Methods

These methods are for `Exchanges`. All methods are static.

-   **[previewCartToExchangeOrder(previewCartToExchangeOrderInput)](#previewcarttoexchangeorderpreviewcarttoexchangeorderinput)**  


    Retrieves a preview of an exchange order, taking into account the order summary balance and the difference between the return order and the cart that represents the exchange order.

-   **[submitCartToExchangeOrder(submitCartToExchangeOrderInput)](#submitcarttoexchangeordersubmitcarttoexchangeorderinput)**  


    Creates an exchange order summary, based on the return order and the cart used for exchanges. The new exchange order summary is attached to the original order summary (created before any exchanges occurred). You can also provide optional payment information and optional information about order summary sequences, which affect the newly created exchange order summary.


### `previewCartToExchangeOrder(previewCartToExchangeOrderInput)`

Retrieves a preview of an exchange order, taking into account the order summary balance and the difference between the return order and the cart that represents the exchange order.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PreviewCartToExchangeOrderOutputRepresentation previewCartToExchangeOrder(ConnectApi.PreviewCartToExchangeOrderInputRepresentation previewCartToExchangeOrderInput)`



#### Parameters

- _previewCartToExchangeOrderInput_

    - : Type: [`ConnectApi.PreviewCartToExchangeOrderInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-preview-cart-to-exchange-order.md)

      Information required to preview a cart to exchange order.

#### Return Value

Type: [`ConnectApi.PreviewCartToExchangeOrderOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-preview-cart-to-exchange-order-output.md)

### `submitCartToExchangeOrder(submitCartToExchangeOrderInput)`

Creates an exchange order summary, based on the return order and the cart used for exchanges. The new exchange order summary is attached to the original order summary (created before any exchanges occurred). You can also provide optional payment information and optional information about order summary sequences, which affect the newly created exchange order summary.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SubmitCartToExchangeOrderOutputRepresentation submitCartToExchangeOrder(ConnectApi.SubmitCartToExchangeOrderInputRepresentation submitCartToExchangeOrderInput)`



#### Parameters

- _submitCartToExchangeOrderInput_

    - : Type: [`ConnectApi.SubmitCartToExchangeOrderInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-submit-cart-to-exchange-order.md)

      Information required to submit a cart to exchange order.

#### Return Value

Type: [`ConnectApi.SubmitCartToExchangeOrderOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-submit-cart-to-exchange-order-output.md)

