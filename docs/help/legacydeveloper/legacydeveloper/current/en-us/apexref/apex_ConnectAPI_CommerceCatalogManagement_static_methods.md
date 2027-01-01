---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f0311350dbff047e5d5ce4e4d23e93becec20cefab2b2159b5044a6d9e280242
title: CommerceCatalogManagement Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_CommerceCatalogManagement_static_methods.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CommerceCatalogManagement_static_methods.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7870c7c13571664d7fbec3bf7a64e0f87554173c004b555352163b81b8b5130
description: Create or update a composite product. Create a variation product.These methods are for CommerceCatalogManagement. All methods are static.Create a composite product.Update a composite product.Create a variation product.
---
# CommerceCatalogManagement Class

Create or update a composite product. Create a variation product.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm "The ConnectApi namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.")

## CommerceCatalogManagement Methods

These methods are for CommerceCatalogManagement. All methods are static.

### compositeCommerceProductCreate(webstoreId, compositeCommerceProductInputRepresentation)

Create a composite product.

#### API Version

61.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.CompositeCommerceProductOutputRepresentation compositeCommerceProductCreate(String webstoreId, ConnectApi.CompositeCommerceProductInputRepresentation compositeCommerceProductInputRepresentation)

#### Parameters

webstoreId

Type: String

ID of the webstore.

compositeCommerceProductInputRepresentation

Type: [ConnectApi.CompositeCommerceProductInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_composite_commerce_product.htm "Composite product input.")

Details used to create the composite product.

#### Return Value

Type: [ConnectApi.CompositeCommerceProductOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_composite_commerce_product_output.htm "Details of a composite product.")

### compositeCommerceProductUpdate(webstoreId, productId, compositeCommerceProductInputRepresentation)

Update a composite product.

#### API Version

61.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.CompositeCommerceProductOutputRepresentation compositeCommerceProductUpdate(String webstoreId, String productId, ConnectApi.CompositeCommerceProductInputRepresentation compositeCommerceProductInputRepresentation)

#### Parameters

webstoreId

Type: String

ID of the webstore.

productId

Type: String

ID of the composite product.

compositeCommerceProductInputRepresentation

Type: [ConnectApi.CompositeCommerceProductInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_composite_commerce_product.htm "Composite product input.")

Details used to update the composite product.

#### Return Value

Type: [ConnectApi.CompositeCommerceProductOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_composite_commerce_product_output.htm "Details of a composite product.")

### compositeCommerceVariationCreate(webstoreId, compositeCommerceVariationInputRepresentation)

Create a variation product.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.CompositeCommerceVariationOutputRepresentation compositeCommerceVariationCreate(String webstoreId, ConnectApi.CompositeCommerceVariationInputRepresentation compositeCommerceVariationInputRepresentation)

#### Parameters

webstoreId

Type: String

ID of the webstore.

compositeCommerceVariationInputRepresentation

Type: [ConnectApi.CompositeCommerceVariationInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_composite_commerce_variation.htm "Composite product variations input.")

Details used to create the variation product.

#### Return Value

Type: [ConnectApi.CompositeCommerceVariationOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_composite_commerce_variation_output.htm "Details of composite product variations.")