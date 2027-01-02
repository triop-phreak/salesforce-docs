---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c24f8d519dced4392fff7db316d695cca2afb7761e20a7766e770aed108c2cc9
title: ApptBookingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-apptbookingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-apptbookingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc241a07130840c59be22e6355b9e15e904acf8b144eb41a7a59903e6e86ce09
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

