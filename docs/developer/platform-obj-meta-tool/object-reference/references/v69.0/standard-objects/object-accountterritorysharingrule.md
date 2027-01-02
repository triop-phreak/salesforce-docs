---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd04a3a3b1cfd607a76a8deb114860169f69e786ceb60cbfcf2602b6b599781d
title: AccountTerritorySharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountterritorysharingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountterritorysharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 804740199b26fc2ac302fbf2d7c2aa2571224c67e0397a467acbb33a92f2f1fa
products:
  - Salesforce Platform
---

# AccountTerritorySharingRule

Represents the rules for sharing an Account within a territory.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Customer Portal users can’t access this object.

## Fields

### AccountAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A value that represents the type of sharing being allowed.
- **Possible values:**
  - **Read**
  - **Edit**
  - **All**

### CaseAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A value that represents the type of access granted to the target group for all child cases of the account.
- **Possible values:**
  - **None**
  - **Read**
  - **Edit**

### ContactAccessLevel

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** A value that represents the type of access granted to the target group for all related contacts on the account.
**note:** This field is read only.
- **Possible values:**
  - **None**
  - **Read**
  - **Edit**

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** A description of the sharing rule. Maximum size is 1000 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 24.0
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Corresponds to **Rule Name** in the user interface.

**note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

### GroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID representing the source group. Accounts owned by users in the source territory trigger the rule to give access.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label of the sharing rule as it appears in the user interface. Limited to 80 characters. Corresponds to **Label** on the user interface.

### OpportunityAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A value that represents the type of access granted to the target group for all opportunities associated with the account.
- **Possible values:**
  - **None**
  - **Read**
  - **Edit**

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID representing the user or group being given access, or, if a territory ID, the users assigned to that territory.

## Usage

Use this object to manage the sharing rules for a particular object. General sharing and territory-related sharing use this object.

