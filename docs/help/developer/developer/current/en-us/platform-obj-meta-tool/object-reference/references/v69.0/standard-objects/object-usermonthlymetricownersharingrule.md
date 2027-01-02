---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6555361c43382f21699f81697561f22169445363d8dc4e46cff377efab92870
title: UserMonthlyMetricOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-usermonthlymetricownersharingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usermonthlymetricownersharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c51a7d81c657aa6684c71ff9c9134e3b8aa9007e64e9a625b00a6bd41b7121c0
products:
  - Salesforce Platform
---

# UserMonthlyMetricOwnerSharingRule

Represents the rules for sharing the user monthly metric with users other than the owner.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Sales Engagement must be enabled.

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Determines the level of access users have to records. Values are:
- **Possible values:**
  - **Read** — Read Only
  - **Edit** — Read/Write

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Description of the sharing rule. Maximum length is 1000 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### GroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the source group. Records that are owned by users in the source group trigger the rule to give access.
- **Relationship name:** GroupId
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Label of the sharing rule as it appears in the UI. Maximum length is 80 characters.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the user or group that you are granting access to.
- **Relationship name:** UserOrGroupId
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Use this object to manage the sharing rules for cases. General sharing and territory management-related sharing use this object.

