---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58f5734e471aacdf8485678643416a3028fcdcadf48339e7cf545990b8ee0c43
title: FulfmtRoutgCriteriaGrp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-fulfmtroutgcriteriagrp.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriagrp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29492cf21dece7b89e9245378d2520174370fe9454aca1e7331ef3835b338235
products:
  - Salesforce Platform
---
# FulfmtRoutgCriteriaGrp

Represents a logical grouping of rules for a specific business context, for example, Fulfillment routing and Delivery estimation.

## Version

Introduced in API version 66.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `create()`, `update()`

## Special Access Rules
- The Salesforce org must have:

- Order Management enabled
- Delivery Estimation enabled
- Delivery Routing Engine enabled
- User must have UseFulfillmentRoutingAPIs user permission. This permission is included in the Order Management Operations Manager permission set.

## Fields

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** An optional description of the rule group.

### DraftFulfmtRoutgCritGrpVerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A reference to the draft version of the rule group. This is the unpublished version that can be edited. Only one draft version of a rule group can exist at a time.

This field is a relationship field.
- **Relationship name:** DraftFulfmtRoutgCritGrpVer
- **Relationship type:** relationship
- **Refers to:** [FulfmtRoutgCriteriaGrpVer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriagrpver.html)

### ExternalReference

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** A unique reference to the Fulfillment Criteria Group record from external callers.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the rule group is active and being executed (`true`) or not (`false`). Inactive groups are excluded from DRL generation and runtime execution, even if they have published versions.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the rule group. Must be unique within the organization.

### PubFulfmtRoutgCritGrpVerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A reference to the published version rule group. This is the version that's active in production and being executed by the rules engine. Only one published version of a rule group can exist at a time.

This field is a relationship field.
- **Relationship name:** PubFulfmtRoutgCritGrpVer
- **Relationship type:** relationship
- **Refers to:** [FulfmtRoutgCriteriaGrpVer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriagrpver.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FulfmtRoutgCriteriaGrpHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FulfmtRoutgCriteriaGrpOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [FulfmtRoutgCriteriaGrpShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

