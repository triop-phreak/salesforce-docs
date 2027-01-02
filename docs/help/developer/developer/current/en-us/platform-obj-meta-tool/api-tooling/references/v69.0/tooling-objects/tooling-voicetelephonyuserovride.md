---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 693527e54d5c42d0f6fd78dc9ac5c1a8af0214c2c7df5fa7232d421185eab988
title: VoiceTelephonyUserOvride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-voicetelephonyuserovride.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-voicetelephonyuserovride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a95450dbab7ea6464e8f0ced0a30bf690d574e562c1eed250c42b2d178d796c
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

