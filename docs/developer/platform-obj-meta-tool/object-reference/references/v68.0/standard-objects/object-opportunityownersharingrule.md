---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef17948ff8fb7542ba6f63eccf6fb2374602ed8cba2c6d59fd063af87aad764e
title: OpportunityOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-opportunityownersharingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityownersharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 793dd31378b4bca92e43247ecd2915ac529541ec31be459706bf34a3fb0becb2
products:
  - Salesforce Platform
---

# OpportunityOwnerSharingRule

Represents a rule for sharing an opportunity with users other than the owner.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** A description of the sharing rule. Maximum size is 1000 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 24.0
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Corresponds to **Rule Name** in the user interface.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### GroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID representing the source group. Opportunities owned by users in the source group trigger the rule to give access.
- **Relationship name:** GroupId
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Introduced:** API version 24.0
- **Description:** Label of the sharing rule as it appears in the user interface. Limited to 80 characters. Corresponds to **Label** on the user interface.

### OpportunityAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A value that represents the type of sharing being allowed.
- **Possible values:**
  - **Read** — Read Only
  - **Edit** — Read/Write

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID representing the target user or group. The target user or group is being given access.
- **Relationship name:** UserOrGroupId
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

## Usage

Use this object to manage the sharing rules for opportunities. General sharing and Territory-related sharing use this object.

