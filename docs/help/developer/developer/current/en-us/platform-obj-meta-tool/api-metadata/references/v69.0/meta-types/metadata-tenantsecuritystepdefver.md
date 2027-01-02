---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 985d98db8504d619d00ec6d1547c7845f289ea80db63f16cca9075cca6994377
title: TenantSecurityStepDefVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-tenantsecuritystepdefver.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-tenantsecuritystepdefver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3edfaeb25b31b560c348207c65e15d7e847b8b6a321af8192b31f9b7779b02c
products:
  - Salesforce Platform
---
# TenantSecurityStepDefVer

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### actionType

- **Type:** StepDefActionType (enumeration of type string)
- **Required:** Yes

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### displayText

- **Type:** string
- **Required:** No

### flowApiName

- **Type:** string
- **Required:** No

### flowInputParameters

- **Type:** string
- **Required:** No

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### standardActionType

- **Type:** StepStandardActionType (enumeration of type string)
- **Required:** No

### status

- **Type:** PlaybookDefVersionStatus (enumeration of type string)
- **Required:** Yes

### stepDef

- **Type:** string
- **Required:** Yes

### versionNumber

- **Type:** double
- **Required:** Yes

