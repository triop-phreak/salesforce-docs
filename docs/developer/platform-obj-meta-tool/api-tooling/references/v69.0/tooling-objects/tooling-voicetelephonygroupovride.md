---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57ff865fd3f3519d26fe9c0ce37bce32b470d9c758e0bd1d2a59bc70da96be08
title: VoiceTelephonyGroupOvride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-voicetelephonygroupovride.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-voicetelephonygroupovride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c86e9d729146c80e1a8db9b994cfb50f016c4060cbbd57987d25c741ce0b199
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

