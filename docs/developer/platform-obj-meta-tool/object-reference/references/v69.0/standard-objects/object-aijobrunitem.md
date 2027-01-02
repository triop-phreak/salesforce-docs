---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c792aec3f4eaa53aa4ba85ea2ad933f7af1ef4c9b2c85a79b8b5ee1bc40ea6db
title: AiJobRunItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aijobrunitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aijobrunitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e777d76dbf5e340ad3152cc51e67a91088bbf9bc0b1c6018bf857f7d5439102
products:
  - Salesforce Platform
---

# AiJobRunItem

Stores an individual item associated with a parent AiJobRun, including the inputs and resulting response.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AiJobRunId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A required reference to the parent AiJobRun record that this item belongs to.

This field is a relationship field.
- **Relationship name:** AiJobRun
- **Relationship type:** relationship
- **Refers to:** [AiJobRun](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aijobrun.html)

### ErrorCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If processing for this item fails, this field contains a numeric code indicating the error.

### ErrorMessage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Contains a detailed, human-readable message that explains the reason for the job run item failure.

### Input

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** Contains the input data for a single item within the job run. For example, in a PromptTemplate job, this is the JSON input for the prompt template.

### InputEncoding

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 66.0

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique, system-generated identifier for the AiJobRunItem record.

### PreprocessedInput

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores an intermediate version of the input data after the preprocessing step. For example, this field could be a hydrated JSON prompt.

### Response

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Contains the generated response for the job item after processing is complete.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Tracks the status of the individual job item.
- **Possible values:**
  - **Ready** — Ready
  - **Completed** — Completed
  - **Failed** — Failed

