---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c7cb44b92c4fe035456413408419dda3ee665400cbfb5b2f2962e3554f09ee3
title: ActnblListKeyPrfmIndAsgnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/sforce-api-objects-actnbllistkeyprfmindasgnt.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-actnbllistkeyprfmindasgnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3327b5b6e04ff2a8042652ff69a7a5ccd689f0c5006308fee92833bde7a759ec
products:
  - Industry Solutions
---

# ActnblListKeyPrfmIndAsgnt

Represents the key performance indicators (KPIs) that are shown on KPI Bar. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Access to this object requires the Industries Sales Excellence add-on license.

## Fields

### ActionableListId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the actionable list for which the key performance indicators are defined.

  This field is a relationship field.

- **Relationship Name**: ActionableList
- **Relationship Type**: Lookup
- **Refers To**: ActionableList

### ActionableListMemberStatusId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status key performance indicator (KPI) that is shown on KPI Bar.

  This field is a relationship field.

- **Relationship Name**: ActionableListMemberStatus
- **Relationship Type**: Lookup
- **Refers To**: ActionableListMemberStatus

### ActnblListKeyPrfmIndDefId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The key performance indicator (KPI) record that the list creator selects to show on KPI Bar.

  This field is a relationship field.

- **Relationship Name**: ActnblListKeyPrfmIndDef
- **Relationship Type**: Lookup
- **Refers To**: ActnblListKeyPrfmIndDef

### DisplayOrder

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The display order of the key performance indicator (KPI) that is shown on KPI Bar.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: For internal use only
