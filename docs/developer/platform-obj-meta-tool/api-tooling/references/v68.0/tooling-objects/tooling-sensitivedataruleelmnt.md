---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07aa17c3b2d207fda8a67236aefc3f63be74328be49fd77bdb59e677a32fd06b
title: SensitiveDataRuleElmnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-sensitivedataruleelmnt.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-sensitivedataruleelmnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a7441f25cf92b6e677333df28def3822371831e640a21616aa8e303a2b92938
products:
  - Salesforce Platform
---
# SensitiveDataRuleElmnt

Represents a predefined PII, PHI, and PCI named-entity type supported by the PII Redaction Model Service.

Each record maps to a specific entity type, such as PERSON, SSN, or CREDIT_CARD that the parent sensitive data rule detects and redacts, and optionally overrides the confidence threshold defined by the parent group.

## Version

Introduced in API version 68.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Category

- **Type:** staticenum
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** Category of the named-entity type.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name for the SensitiveDataRuleElmnt object.

### IsEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** Indicates whether the entity type is active for the parent rule (`true`) or not (`false`).

The default value is `false`, which temporarily deactivates detection for the entity type without deleting the record.

### Language

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The language of the SensitiveDataRuleElmnt.

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Label for the SensitiveDataRuleElmnt. In the UI, this field is MasterLabel.

### SensitiveDataRuleElmntGrpId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the associated sensitive data rule element group.

This field is a relationship field.

### Type

- **Type:** staticenum
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** PII/PCI named-entity type to detect and redact.

