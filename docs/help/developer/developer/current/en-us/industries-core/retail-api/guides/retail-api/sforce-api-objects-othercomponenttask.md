---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7f84de315d06edcd5e39ecc57a59a8d5729d1c17c668f3eb4f1321b9e997c93
title: OtherComponentTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-othercomponenttask.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-othercomponenttask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e6d6e19854af49cf3994a825ad973139cec345853eefda52d921870e888ae95
products:
  - Consumer Goods
---

# OtherComponentTask

Represents the details of a component task performed in a visit. A component task allows customers to launch components from the task framework. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Description of the task.

### FullyQualifiedName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the task prefixed with the namespace. For example, a component xyz in the c namespace must be named as c__abc.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Unique identification of the task.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the component task record owner.

### ParentTaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Assessment task associated with the component task.

### ParticipantRoleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The participant role that's associated with the task.

    This field is a polymorphic relationship field and is available in API version 58.0 and later.

-   **Relationship Name**: ParticipantRole
-   **Relationship Type**: Lookup
-   **Refers To**: ParticipantRole

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

-   **[OtherComponentTaskShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

-   **[OtherComponentTaskHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.

