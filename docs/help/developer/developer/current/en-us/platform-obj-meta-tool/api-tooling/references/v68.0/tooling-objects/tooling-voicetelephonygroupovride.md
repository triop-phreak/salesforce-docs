---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db05fd400618be527f10d5f560f964bcaf36f38860dc775c4b588d83714b3cd4
title: VoiceTelephonyGroupOvride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-voicetelephonygroupovride.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-voicetelephonygroupovride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0379ba34aa8409f1d04e1504ee3ad1023f6b7101d54cf33fba7067b0af7f316c
products:
  - Salesforce Platform
---
# VoiceTelephonyGroupOvride

Represents group-level telephony settings that override the default org-level configuration.

## Version

Introduced in API version 68.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, you must enable Salesforce Voice Contact Center Admin for Amazon Connect and Salesforce Voice Contact Center Admin (Partner Telephony) for partner telephony providers.

## Fields

### UserGroupId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** Unique ID of the group to which the telephony configuration override applies. Each group can have only one override assignment.

This field is a relationship field.

### VoiceTelephonyDefinitionId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** ID of the voice telephony configuration associated with the override.

This field is a relationship field.

## Usage

Use VoiceTelephonyGroupOvride to associate a Salesforce queue with a VoiceTelephonyDefinition record. This association determines which generic outbound caller ID configurations are available to contact center representatives who are members of the queue. A representative can access definitions associated with any eligible queue that they belong to. Multiple VoiceTelephonyGroupOvride records can reference the same VoiceTelephonyDefinition record.

