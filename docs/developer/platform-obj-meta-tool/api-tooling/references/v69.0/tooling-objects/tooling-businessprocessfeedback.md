---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f42b8eac045ebbb7f88ec9b0de9b2d451f8728183208b65da29b73bfd9cd3fd
title: BusinessProcessFeedback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-businessprocessfeedback.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-businessprocessfeedback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 739d6b62c19bcaf68109dacd8a077c24e3429e9b4893b43799b38823a3703c17
products:
  - Salesforce Platform
---
# BusinessProcessFeedback

Represents information about the survey and the question associated with each stage in a customer lifecycle map.

## Version

Introduced in API version 51.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### BusinessProcessDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Unique identifier of the stage associated with the survey and question.
- **Relationship name:** BusinessProcessDefinition
- **Relationship type:** masterdetail
- **Refers to:** [BusinessProcessDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-businessprocessdefinition.html)

### ActionType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Method of collecting feedback.
- **Possible values:**
  - **SURVEY** — Survey (default)
  - **PHONE_CALL** — Phone Call
- **Default value:** SURVEY

### ActionName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Name of the survey used to gather feedback.

### ActionParam

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Name of the question used to gather feedback.

