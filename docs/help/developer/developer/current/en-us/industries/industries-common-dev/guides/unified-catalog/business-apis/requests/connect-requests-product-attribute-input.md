---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2e57c26504e312aa4e074b0c59f0a7cb14f0938ce282378cc8f8de183b8315c
title: Product Attribute Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/requests/connect-requests-product-attribute-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-product-attribute-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f03b75696a3fe45f752f1e451b930b9897109aebccdfd822b4e49c6e0b81e683
products:
  - Industry Solutions
---

# Product Attribute Input

Product attribute identifier and quantity value for a service request.

## JSON Example



```nolang
{
  "id": "a1Bxx0000001ABC",
  "quantity": 1
}
```

## Properties

| Name       | Type    | Description                                                           | Required or Optional | Available Version |
| ---------- | ------- | --------------------------------------------------------------------- | -------------------- | ----------------- |
| `id`       | String  | Unique identifier of the product attribute to include in the request. | Required             | 64.0              |
| `quantity` | Integer | Quantity value for the selected product attribute.                    | Required             | 64.0              |
