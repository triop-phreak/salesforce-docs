---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c58ad2cf8b9c9e74ca214b0ccbc11b3b8805b0b742109b41c3202af281d632d3
title: HealthInsDataSyncDefn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-healthinsdatasyncdefn.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-healthinsdatasyncdefn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a07a48cc855ef3a6152ce275692894696124f3169b147cadb40d3eae5312a397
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

