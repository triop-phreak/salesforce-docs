---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a621443091d91f89d0027832ebdc49f0eecfafd2ccfc925d97a7b59f81abd1eb
title: BusinessProcessFeedback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-businessprocessfeedback.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessprocessfeedback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e794b12c8ff9a08c6866c48d5e509f0e9c273d60a137872f562853b8cb80009
products:
  - Salesforce Platform
---

# BusinessProcessFeedback

Setup object that stores information about the survey and the question associated with each stage in a customer lifecycle map. Customer lifecycle maps are used to track the scores provided by customers across their lifecycle using Salesforce Surveys.

## Version

Introduced in API version 48.0.

This object is reserved for internal use, and is available in API version 49.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ActionName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 49.0
- **Description:** Name of the survey used to gather feedback.

### ActionParam

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 49.0
- **Description:** Name of the question used to gather feedback.

### ActionType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 49.0
- **Description:** Method of collecting feedback.

Possible value is:
- **Possible values:**
  - **PHONE_CALL** — PHONE_CALL
  - **SURVEY** — SURVEY

### BusinessProcessDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier of the stage associated with the survey and question.
- **Relationship name:** BusinessProcessDefinition
- **Relationship type:** masterdetail
- **Refers to:** [BusinessProcessDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessprocessdefinition.html)

