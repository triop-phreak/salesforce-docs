---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffb736668ac252aef08eee14309f0b62df512ba269b102d7d4bbe7e72bcde2ff
title: FulfmtRoutgCriteriaGrpVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-fulfmtroutgcriteriagrpver.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriagrpver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a46bbcb446a8a63bc5485f34dc4f6cfe01e9e171dbf4e3f9e160a4aadefde5d
products:
  - Salesforce Platform
---
# FulfmtRoutgCriteriaGrpVer

Manages versioning and lifecycle states for fulfillment criteria groups, providing stable external references while supporting versioning.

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

### FulfmtRoutgCriteriaGrpId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** A foreign key reference to the parent RuleGroup entity. Links this version to its parent group and establishes the versioning relationship.

This field is a relationship field.
- **Relationship name:** FulfmtRoutgCriteriaGrp
- **Relationship type:** masterdetail
- **Refers to:** [FulfmtRoutgCriteriaGrp](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriagrp.html)

### IsByPassSplits

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### MaxSplitsAllowed

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Default value:** 1

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the rule group. Usually inherited from the parent RuleGroup, though it is customizable.

### State

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The current lifecycle state of this rule group version. Determines which operations are allowed and whether the version is active in production.
- **Possible values:**
  - **Archived** — Archived
  - **Draft** — Draft
  - **PendingArchive** — PendingArchive — Pending Archive
  - **PendingPublished** — PendingPublished — Pending Published
  - **Published** — Published

### VersionNumber

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The sequential version number that increments automatically with each new version. This field is system-managed and can't be manually edited.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FulfmtRoutgCriteriaGrpVerHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

