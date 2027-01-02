---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7bd5e1ab834b2c7c25712d99f32a5625ef0426249711b28477aaa4244ad1899
title: VoiceTelephonyUserOvride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-voicetelephonyuserovride.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-voicetelephonyuserovride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 437a2c9ef735591d2ca1defd7de40d9d768dc7d8c86d8fc54405850f97bc30c0
products:
  - Salesforce Platform
---
# VoiceTelephonyUserOvride

Represents user-level telephony settings that override the default org-level configuration.

## Version

Introduced in API version 68.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, enable Agentforce Contact Center Admin (Salesforce Voice) permission set.

## Fields

### UserId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** Unique ID of the user to which the telephony configuration override applies. Each user can have only one override assignment.

This field is a relationship field.

### VoiceTelephonyDefinitionId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** ID of the voice telephony configuration associated with the override.

This field is a relationship field.

