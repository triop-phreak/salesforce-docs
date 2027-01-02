---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fe476bdaba50f0eb67de251150c3c4f805b1dba91ec1506b7509ec39b59de73
title: StandardObjectNameOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/associated-objects/npc-associated-objects-ownersharingrule.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-associated-objects-ownersharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b59d09b83799fa0abf564742664f5ea92317ae9da13722735b88fcb8307902e8
products:
  - Nonprofit
---

# *StandardObjectName*OwnerSharingRule

*StandardObjectName*OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

The object name is variable and uses *StandardObjectName*OwnerSharingRule syntax. For example, ChannelProgramOwnerSharingRule is a rule for sharing a channel program with users other than the channel program owner. We list the available associated owner sharing rule objects at the end of this topic. For specific version information, see the standard object documentation.

To enable access to this object, contact Salesforce customer support. But we recommend that you use Metadata API to programmatically update owner sharing rules instead because it triggers automatic sharing rule recalculation. The [SharingRules](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingrules.htm) Metadata API type is enabled for all orgs.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for ChannelProgramOwnerSharingRule, see the special access rules for ChannelProgram.

## Fields

### AccessLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Determines the level of access users have to records. Values are `Read` (read only) or `Edit` (read/write).

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Description of the sharing rule. Maximum length is 1000 characters.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package, and the changes are reflected in a subscriber's organization.

  When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance can slow while Salesforce generates one for each record.

### GroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the source group. Records that are owned by users in the source group trigger the rule to give access.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Label of the sharing rule as it appears in the UI. Maximum length is 80 characters.

### UserOrGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the user or group that you are granting access to.
