---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3436e16834d78ccada234bc19ae74cad2cf2f49a196154d914ba45892602fd0d
title: SensitiveDataRuleElmntGrp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-sensitivedataruleelmntgrp.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-sensitivedataruleelmntgrp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f25181c15e785aa07088dabaf7de6a2e0f2d38a7f4208ec9eb11530cf6241a77
products:
  - Salesforce Platform
---
# SensitiveDataRuleElmntGrp

Stores Named Entity Recognition (NER)-based sensitive-data rules at the organization level to redact PII/PCI from voice and messaging transcripts.

Each record defines the redaction action, mask character, participant roles, channel, and an optional default confidence threshold. These rules run in parallel with regex-based [LiveChatSensitiveDataRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechatsensitivedatarule.htm) and merges all detected spans before applying redaction.

## Version

Introduced in API version 68.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ChannelName

- **Type:** staticenum
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** Channel to which the rule group applies.

### Description

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** Summary of what this rule redacts and its intended purpose. Admins can view the description while managing or reviewing rules.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique API name of the object.

### Language

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The language of the SensitiveDataRuleElmntGrp.

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Label for the SensitiveDataRuleElmntGrp. In the UI, this field is MasterLabel.

