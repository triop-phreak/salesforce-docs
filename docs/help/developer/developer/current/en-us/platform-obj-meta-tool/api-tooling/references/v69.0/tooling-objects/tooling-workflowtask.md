---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff13cdfb841cdd0da07c68376e180d80a58518ccbf734ec0bbe8eca1b2e8a615
title: WorkflowTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-workflowtask.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-workflowtask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 672ce90f54552a3c226e54eaa952cef03b73085cba5efa574866858769f785c9
products:
  - Salesforce Platform
---

# WorkflowTask

Represents a workflow task that is used to fire off a specific workflow action when the specified criteria is met. Includes access to the associated WorkflowRule object in Salesforce Metadata API.

Available from API version 32.0 or later.

## Version

Introduced in API version 32.0.

## Supported SOAP API Calls

`create()`, `delete()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Supported REST API Methods

`Query`, `DELETE`, `GET`, `PATCH`, `POST`

## Fields

### EntityDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the entity containing the workflow task.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The full name of the associated metadata object in Metadata API.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### ManageableState

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### Metadata

- **Type:** WorkflowTask
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Workflow task metadata.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace of the package containing the workflow task object.

### Priority

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The task’s priority. Values are:

- High
- Normal
- Low

### Status

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The task’s status. Values are:

- Not Started
- In Progress
- Completed
- Waiting on someone else
- Deferred

### Subject

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A subject for the workflow task. It is used if an email notification is sent when the task is assigned.

