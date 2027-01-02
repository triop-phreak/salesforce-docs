---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65ce775b1b7769691daaa1ce9c4d10ae83fdc98a246d6009e61ee97df1d2ce7c
title: VoiceTelephonyProfileOvride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-voicetelephonyprofileovride.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-voicetelephonyprofileovride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1376d01d37b827f750c286225aa19c942d6c503ab7890a40b152b12ea318b8b9
products:
  - Salesforce Platform
---
# VoiceTelephonyProfileOvride

Represents profile-level telephony settings that override the default org-level configuration.

## Version

Introduced in API version 68.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, enable Agentforce Contact Center Admin (Salesforce Voice) permission set.

## Fields

### ProfileId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** Unique ID of the profile assignment to which the telephony configuration override applies. Each profile can have only one override assignment.

This field is a relationship field.

### VoiceTelephonyDefinitionId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** ID of the voice telephony configuration associated with the override.

This field is a relationship field.

