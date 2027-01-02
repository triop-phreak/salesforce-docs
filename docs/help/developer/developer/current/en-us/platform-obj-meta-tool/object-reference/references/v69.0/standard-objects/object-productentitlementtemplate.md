---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d13cb01e9192f8cbf64ceb4d87fc1008e004b6681a4625235fa071711bfc3e72
title: ProductEntitlementTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productentitlementtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productentitlementtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0a2047d1f5a5483d9bf3f7be4eab2cc71edbb17f3eb44ee0e120a0f0fe5bd20
products:
  - Salesforce Platform
---
# ProductEntitlementTemplate

Represents predefined terms of customer support (Entitlement) that users can add to products (Product2).

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Summer ’20 and later, only Salesforce admins, users with access to the Case, Entitlement, or Work Order objects, and users with the View Setup and Configuration permission can access this object.

## Fields

### EntitlementTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the entitlement template. Must be a valid ID.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the Product2 associated with the entitlement template. Must be a valid ID.

## Usage

Use to query and manage entitlement templates.

