---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88e06dddd27c5d312ce3c3fec649f17328a0d894fe82d5758085cf9949a6dbf9
title: StandardObjectNameOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/associated-objects/sforce-api-associated-objects-ownersharingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f5642067fdd361543e5ccb0a897f2e87f0f6d194c91361827801d4144896aed
products:
  - Salesforce Platform
---

# StandardObjectNameOwnerSharingRule

*StandardObjectName*OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

The object name is variable and uses *StandardObjectName*OwnerSharingRule syntax. For example, ChannelProgramOwnerSharingRule is a rule for sharing a channel program with users other than the channel program owner. The available associated owner sharing rule objects are listed at the end of this topic. For specific version information, see the standard object documentation.

**note:** To enable access to this object, contact Salesforce customer support. But we recommend that you use Metadata API to programmatically update owner sharing rules instead because it triggers automatic sharing rule recalculation. The [SharingRules](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingrules.htm) Metadata API type is enabled for all orgs.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for ChannelProgramOwnerSharingRule, see the special access rules for ChannelProgram.

## Fields

### AccessLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Determines the level of access users have to records.
- **Possible values**:

  - `Read` (read only)
  - `Edit` (read/write)

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Description of the sharing rule. Maximum length is 1,000 characters.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package, and the changes are reflected in a subscriber’s organization. When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance can slow while Salesforce generates one for each record.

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
- **Description**: ID of the user or group that you're granting access to.
