---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d53d519d6b82123df04dec9eb0fd3629af66337c8db37c52fbe27cf634b14382
title: HealthInsDataSyncDefn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-healthinsdatasyncdefn.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-healthinsdatasyncdefn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de3e1089c46594ff1ca57b36b23eba0d3764ba84aab945cd15bb0bef3d66329c
products:
  - Salesforce Platform
---
# HealthInsDataSyncDefn

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### batchSize

- **Type:** int
- **Required:** No

### changeDetectionField

- **Type:** string
- **Required:** No

### executionProcessReference

- **Type:** string
- **Required:** Yes

### executionProcessType

- **Type:** HealthInsExecutionType (enumeration of type string)
- **Required:** Yes

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### maxRetryAttempts

- **Type:** int
- **Required:** No

### retryDelaySeconds

- **Type:** int
- **Required:** No

### sourceObjectApiName

- **Type:** string
- **Required:** Yes

### status

- **Type:** HealthInsDataSyncDefnStatus (enumeration of type string)
- **Required:** Yes

### syncMode

- **Type:** HealthInsSyncMode (enumeration of type string)
- **Required:** No

