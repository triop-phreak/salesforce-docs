---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f6e89a53fb645e68d57a46385e4b5ecae39a2593bc09e23f1ebc27e94183731
title: AsmtIndDefExt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-asmtinddefext.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-asmtinddefext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adb33486bbe13b3a19f1585fb0b17920bf9a49c1edb44fbf1a514eb2879228b3
products:
  - Life Sciences
---

# AsmtIndDefExt

Represents the translations of assessment indicator definitions. The API name for the Assessment Indicator Definition object is 29 characters, exceeding the 25-character limit for data translation. So, translating assessment indicator definitions requires a new object. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentIndDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The assessment indicator definition associated with the translation.

  This field is a relationship field.

- **Relationship Name**: AssessmentIndDefinition
- **Relationship Type**: Master-detail
- **Refers To**: AssessmentIndicatorDefinition

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the assessment indicator definition associated with the translation.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the assessment indicator definition translation.

