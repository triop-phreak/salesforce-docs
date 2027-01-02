---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6db328dff3c9273a46ff6f9ca6c61ba7ca4d7370c2e9b74a835a4317a8bd3911
title: CommerceCatalogManagement Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-commercecatalogmanagement-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercecatalogmanagement-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf45981dc4bb45025501d556a26a6494fb9e246054531215e04b34fdeb00e722
products:
  - Salesforce Platform
---

# CommerceCatalogManagement Class

Create or update a composite product. Create a variation product.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommerceCatalogManagement Methods

These methods are for `CommerceCatalogManagement`. All methods are static.

### `compositeCommerceProductCreate(webstoreId, compositeCommerceProductInputRepresentation)`

Create a composite product.

#### API Version

61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CompositeCommerceProductOutputRepresentation compositeCommerceProductCreate(String webstoreId, ConnectApi.CompositeCommerceProductInputRepresentation compositeCommerceProductInputRepresentation)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _compositeCommerceProductInputRepresentation_

    - : Type: [`ConnectApi.CompositeCommerceProductInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-composite-commerce-product.md)

      Details used to create the composite product.

#### Return Value

Type: [`ConnectApi.CompositeCommerceProductOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-composite-commerce-product-output.md)

### `compositeCommerceProductUpdate(webstoreId, productId, compositeCommerceProductInputRepresentation)`

Update a composite product.

#### API Version

61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CompositeCommerceProductOutputRepresentation compositeCommerceProductUpdate(String webstoreId, String productId, ConnectApi.CompositeCommerceProductInputRepresentation compositeCommerceProductInputRepresentation)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the composite product.

- _compositeCommerceProductInputRepresentation_

    - : Type: [`ConnectApi.CompositeCommerceProductInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-composite-commerce-product.md)

      Details used to update the composite product.

#### Return Value

Type: [`ConnectApi.CompositeCommerceProductOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-composite-commerce-product-output.md)

### `compositeCommerceVariationCreate(webstoreId, compositeCommerceVariationInputRepresentation)`

Create a variation product.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CompositeCommerceVariationOutputRepresentation compositeCommerceVariationCreate(String webstoreId, ConnectApi.CompositeCommerceVariationInputRepresentation compositeCommerceVariationInputRepresentation)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _compositeCommerceVariationInputRepresentation_

    - : Type: [`ConnectApi.CompositeCommerceVariationInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-composite-commerce-variation.md)

      Details used to create the variation product.

#### Return Value

Type: [`ConnectApi.CompositeCommerceVariationOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-composite-commerce-variation-output.md)

