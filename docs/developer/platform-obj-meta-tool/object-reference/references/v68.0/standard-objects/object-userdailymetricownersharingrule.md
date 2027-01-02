---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6956f30020c5d4c54ddef188d1a880fcf5e9316c0e4604458e0a3d35356bf5f
title: UserDailyMetricOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userdailymetricownersharingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdailymetricownersharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98d22dc8e2199f294eed77d9ec42d379e2acfd890062ef97eaf650dc17c9b4ff
products:
  - Salesforce Platform
---

# UserDailyMetricOwnerSharingRule

Represents the rules for sharing the user daily metric with users other than the owner.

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

