---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81b1e52da7b1f08cdc52aba8d85fe9976e01d6cbb570fe64a0047e3a7652d81a
title: EnablementCompetencyDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-enablementcompetencydef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-enablementcompetencydef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09021328a46e585e03bf01aeda2b581282a7af4fc39161be6db09a04b585594f
products:
  - Salesforce Platform
---

# EnablementCompetencyDef

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### evaluationConditions

- **Type:** string
- **Required:** No

### evaluationInstructions

- **Type:** string
- **Required:** Yes

### evaluationScope

- **Type:** EvaluationScope (enumeration of type string)
- **Required:** Yes

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### sourceCompetencyTemplate

- **Type:** string
- **Required:** No

