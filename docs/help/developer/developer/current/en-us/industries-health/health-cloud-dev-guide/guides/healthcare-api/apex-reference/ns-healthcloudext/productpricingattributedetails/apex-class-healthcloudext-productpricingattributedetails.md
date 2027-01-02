---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d40bd37336f729530e26091efe0786bd00febf1bd49cbdf25fa21426b5337a6
title: ProductPricingAttributeDetails Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/productpricingattributedetails/apex-class-healthcloudext-productpricingattributedetails.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-productpricingattributedetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d496e51ef593951cdec2fd714f91307f43ebd515de310563c90119150e435c2
products:
  - Health
---

# ProductPricingAttributeDetails Class

Represents details about a product's pricing attributes and their associated quantities.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[pricingAttributeList](#pricingattributelist)**


    Represents the list of Pricing Attribute Apex Objects that are applicable for the Product.

- **[productId](#productid)**


    Represents the unique identifier of the Product.

- **[unitCount](#unitcount)**


    Represents the count of the products for which the pricing attributes are applicable.

## `pricingAttributeList`

Represents the list of Pricing Attribute Apex Objects that are applicable for the Product.

### Signature

`global List<healthcloudext.PricingAttribute> pricingAttributeList { get; set; }`


### Property Value

Type: List\<>

## `productId`

Represents the unique identifier of the Product.

### Signature

`global String productId { get; set; }`


### Property Value

Type: String

## `unitCount`

Represents the count of the products for which the pricing attributes are applicable.

### Signature

`global Integer unitCount { get; set; }`


### Property Value

Type: Integer
