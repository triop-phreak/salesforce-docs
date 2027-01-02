---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1e415a01fcbc84f288cbf56362bc2857f876ded303c28f991dab13c9ec0a1fc
title: SfdcPartnerOrderBillingTrxn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sfdcpartnerorderbillingtrxn.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerorderbillingtrxn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b40a247140b0dab98c1f5d187e21f6bdb636d26f704a7e2d34d74110dc0d7c4
products:
  - Salesforce Platform
---
# SfdcPartnerOrderBillingTrxn

Represents the junction between SfdcPartnerOrder and SfdcPartnerBillingTrxn in a Partner Business Org (PBO). This allows for a many-to-many relationship between the two objects and is used as the customer facing link between Orders and Stripe invoice data.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated transaction name that uses the format: SPOBT-{00000000}.

### PartnerBillingTransactionId

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The Stripe invoice ID.

This field is a relationship field.

### SfdcPartnerOrderId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the associated partner order.

This field is a relationship field.
- **Relationship name:** SfdcPartnerOrder
- **Relationship type:** masterdetail
- **Refers to:** [SfdcPartnerOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerorder.html)

