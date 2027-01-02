---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e412e9eb78a4005256d94f22c7adb7eae14679327e500cf3abc9f92d52e4a115
title: OvertimeApprover
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-overtimeapprover.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-overtimeapprover.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38f1eccc4f44759f8d3aadee2d1ebde65781464c94d4de0790839438e3f17e32
products:
  - Energy and Utilities
---

# OvertimeApprover

Represents a person who approves overtime hours. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApproverRole

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The role of the overtime approver.

### ApproverUserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user ID associated with the overtime approver if the approver is a Salesforce user. This field is a relationship field.
-   **Relationship Name**: ApproverUser
-   **Refers To**: User

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID assigned to the overtime approver by an external data source.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the overtime approver is active (true) or not (false).
-   **Default value**: `false`
