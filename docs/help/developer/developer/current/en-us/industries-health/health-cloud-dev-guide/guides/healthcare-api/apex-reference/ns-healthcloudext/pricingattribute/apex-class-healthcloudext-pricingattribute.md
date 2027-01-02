---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 716338a3b0814f579cef4f80b9adf9e37ce2180bc867d961948899af211596c5
title: PricingAttribute Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/pricingattribute/apex-class-healthcloudext-pricingattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-pricingattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 990e3bc475b987c5a9e5867dea5dc8015adddbf3d0539fd1788319dc2fac529b
products:
  - Health
---

# PricingAttribute Class

Represents the attribute key, attribute value, and a boolean indicating if the attribute is a picklist type for a product.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[attributeDefinitionId](#attributedefinitionid)**


    Represents the unique identifier of the Attribute Definition for the Product.

- **[attributeValue](#attributevalue)**


    Represents the value of the attribute definition that needs to be considered for pricing, if the attribute is of type Picklist then the attribute value should be a unique identifier of the Attribute Picklist Value.

- **[isAttributeDefinitionDataTypePicklist](#isattributedefinitiondatatypepicklist)**


    Represents if the attribute definition is of type Picklist.

## `attributeDefinitionId`

Represents the unique identifier of the Attribute Definition for the Product.

### Signature

`global String attributeDefinitionId { get; set; }`


### Property Value

Type: String

## `attributeValue`

Represents the value of the attribute definition that needs to be considered for pricing, if the attribute is of type Picklist then the attribute value should be a unique identifier of the Attribute Picklist Value.

### Signature

`global String attributeValue { get; set; }`


### Property Value

Type: String

## `isAttributeDefinitionDataTypePicklist`

Represents if the attribute definition is of type Picklist.

### Signature

`global Boolean isAttributeDefinitionDataTypePicklist { get; set; }`


### Property Value

Type: Boolean
