---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1640aaf8ceb36b0b1f0d54f56bc57674a51002afff9d59ff292142d8a9f38365
title: ContentDistributionEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentdistributioneventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdistributioneventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6deb59c335b91797369e36a986425933e0473e47498ff4c371fc665452add524
products:
  - Salesforce Platform
---

# ContentDistributionEventLog

Content Distribution events contain information about content distributions and deliveries to users.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### Action

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The action that’s used when a delivery is viewed.

### DeliveryIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the content delivery.

### DeliveryLocation

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The location of the delivery.

### RelatedObjectIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the record that’s associated with the delivery distribution.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `20130715233322.670`.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

### VersionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the content version.

