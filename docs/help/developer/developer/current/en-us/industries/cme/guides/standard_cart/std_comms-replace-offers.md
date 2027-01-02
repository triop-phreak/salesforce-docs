---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2350032d3a94e95686694aac7cb5699dc973f6df47835481735c8443b1a01cc5
title: Replace OffersAdd commentMore actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/standard_cart/std_comms-replace-offers.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/std_comms-replace-offers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8ed015a5313ea04b3b52a15dc1ad87476163a87e45113e5ce15ab07676e88bd
products:
  - Industry Solutions
---
# Replace OffersAdd commentMore actions

The `replaceOffers` API enables the replacement of an assetized product (source product) with another product from the same product family (target product) within an order or quote. This process preserves attributes, child products, and specific fields from the original order line item (OLI) during the replacement.

**Key Features:**

- **Source and Target Product Replacement:**
  - The target product must belong to the same product family as the source product.
  - Attributes from the source product are copied to the target product if they match.
- **Child Product Handling:**
  - Common child products between source and target are copied, including their quantity and attribute configuration.
  - Optional child products present in the source are added to the target during replacement.
  - Optional child products can be nested within the product bundle hierarchy.
- **Line Item Field Copying:**
  - Both standard and custom fields can be copied from the source to the target line item.
  - Field settings must be configured under the feature name `COPFieldsToCopyDuringReplace`.
- **Copying Line Item Properties:**
  - Transfers relevant attributes and fields from the source item to the target item.
  - Mandatory fields are always copied, including those defined under `COPFieldsToCopyDuringReplace`.
- **Addition of Optional Line Items:**
  - Optional line items in source and target bundles are automatically added under the target bundle if present in the source.

This API supports the guest user enhancements that Salesforce introduced with the Winter ‘21 release. To encrypt and decrypt data for guest users, use the `UserSecurity` class with this API. See Guest User Technical Details.

For additional information, ​see UserSecurity Class and CPQ and Digital Commerce Changes for Guest Users.


## Remote Method

```nolang
replaceOffers
```

## REST Handler

```nolang
APIReplaceOffersCartsCpqV2
```

## REST Method

```nolang
replaceOffers
```

## Package

Communication (vlocity_cmt)

## API Parameters and Response Format

For API parameter names and descriptions, see [Cart-Based API Swagger Reference](https://developer.salesforce.com/docs/industries/cme/references/cpq?meta=Summary).


## Resource Information

- **Resource URL:** `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/offermigration/replacement`
- **HTTP Method:** POST
- **Content-Type:** application/json
- **Response Format:** JSON

## Example REST Request

```http
POST /v2/cpq/carts/{cart_ID}/offermigration/replacement
Content-Type: application/json

{
  "attributeCodesToCopyDuringReplace": [
    "CMT-9413-4",
    "CMT-9413"
  ],
  "price": true,
  "targetOfferIdToItemIds": "01uf40000039ps9AAA:802f400000Pxl2mAAB_802f400000Pul2mAAB"
}
```

## Example REST Response

```nolang
{
  "actions": {
    "itempricesupdated": {
      "client": {
        "params": {}
      },
      "remote": {
        "params": {}
      },
      "rest": {
        "method": "GET",
        "link": "/services/apexrest/vlocity_cmt/v2/cpq/carts/801xx000003H57rAAC/price?price=false&cartId=801xx000003H57rAAC",
        "params": {}
      }
    }
  },
  "messages": [
    {
      "message": "Replacement applied successfully",
      "code": "830",
      "severity": "INFO"
    }
  ],
  "totalSize": 0
}
```
