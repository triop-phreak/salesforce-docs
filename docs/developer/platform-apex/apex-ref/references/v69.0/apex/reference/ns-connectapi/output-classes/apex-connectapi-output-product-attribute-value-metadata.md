---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcf451d4dd9bedeed45d1a53ba44d4b10ca50c6dd878b2a5883a22c92d5d2b26
title: ConnectApi.ProductAttributeValueMetadataRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-attribute-value-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attribute-value-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 278d45306f5cfc177dd4e0f8d5e265f5c758d26e428bbf47560ce241c61bacd6
products:
  - Salesforce Platform
---

# ConnectApi.ProductAttributeValueMetadataRepresentation

Metadata for a product attribute value.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`apiName`|String|API Name of the product attribute picklist value. For example, `blue__c`.|63.0|
|`colorHexCode`|String|Hex code value of a color attribute. For example, `#0000FF`.|63.0|
|`label`|String|Label of the picklist value for a custom field product attribute. For example, `Red`.|63.0|
|`variantAvailable`|Boolean|Specifies whether a variation product exists (`true`) or not (`false`).|63.0|

