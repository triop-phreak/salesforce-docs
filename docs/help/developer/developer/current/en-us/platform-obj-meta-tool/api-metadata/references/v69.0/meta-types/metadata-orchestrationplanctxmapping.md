---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c58b1ad885db3f85c5a61005f092fa248bd63e944b492a4d3a6471b5f154ff49
title: OrchestrationPlanCtxMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-orchestrationplanctxmapping.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-orchestrationplanctxmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 788679d4aa6721d7dcb48f851898d92814a10dcf5039cd0d59a2ca7789536364
products:
  - Salesforce Platform
---
# OrchestrationPlanCtxMapping

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### contextDefinition

- **Type:** string
- **Required:** Yes

### contextItemNode

- **Type:** string
- **Required:** No

### contextMapping

- **Type:** string
- **Required:** Yes

### contextRootNode

- **Type:** string
- **Required:** Yes

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### objectName

- **Type:** string
- **Required:** Yes

### orchestrationType

- **Type:** PlanUsageType (enumeration of type string)
- **Required:** Yes

