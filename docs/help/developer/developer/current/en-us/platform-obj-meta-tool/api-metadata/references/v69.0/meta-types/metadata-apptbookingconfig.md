---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2212262c7d34da2de3f1c26a90f548b57cac1d96259cd6d1fcfbfa30b3428373
title: ApptBookingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-apptbookingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-apptbookingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff670d9e82f9422a86c1f8b6928355f324f4b2fdc9d3038e92ec75a06d3f893a
products:
  - Salesforce Platform
---

# ApptBookingConfig

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### apexClass

- **Type:** string
- **Required:** No

### assignedProviderRole

- **Type:** string
- **Required:** No

### attendanceDaysCount

- **Type:** int
- **Required:** No

### attendanceThresholdPct

- **Type:** double
- **Required:** No

### bestTimeSlotsDefinition

- **Type:** string
- **Required:** No

### canCreateDuplicateRecord

- **Type:** boolean
- **Required:** Yes

### getSlotStatusTimeout

- **Type:** int
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isSingleSourceSystem

- **Type:** boolean
- **Required:** No

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### namedCredential

- **Type:** string
- **Required:** No

### serviceApptRecordTypeName

- **Type:** string
- **Required:** No

