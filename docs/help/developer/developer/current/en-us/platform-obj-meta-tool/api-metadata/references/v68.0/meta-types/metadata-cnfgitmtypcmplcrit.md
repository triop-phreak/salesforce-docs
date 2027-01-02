---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aff08902dfb33f71fc91b841c3b808281979398fb41773cd66e6ab50adfda29
title: CnfgItmTypCmplCrit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-cnfgitmtypcmplcrit.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-cnfgitmtypcmplcrit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c93a87e0d99865670996f63af34969649021900f40bb3132a9d66a192257a8f1
products:
  - Salesforce Platform
---
# CnfgItmTypCmplCrit

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### criteriaType

- **Type:** CnfgComplianceRuleLogic (enumeration of type string)
- **Required:** Yes

### customLogic

- **Type:** string
- **Required:** No

### dataActionName

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### displayName

- **Type:** string
- **Required:** Yes

### generatedQuery

- **Type:** string
- **Required:** No

### insightsApiName

- **Type:** string
- **Required:** No

### isApplicableToAllCiType

- **Type:** boolean
- **Required:** Yes

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### status

- **Type:** CnfgComplianceRuleStatus (enumeration of type string)
- **Required:** Yes

