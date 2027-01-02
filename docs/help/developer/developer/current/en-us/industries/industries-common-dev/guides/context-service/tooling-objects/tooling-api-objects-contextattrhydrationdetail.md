---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ce273012789c9fdc0344a08fb86f9fa91058bd196c02ff4677845208617a827
title: ContextAttrHydrationDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/tooling-objects/tooling-api-objects-contextattrhydrationdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-contextattrhydrationdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ea99e9138c6b9cbf16179ef5715b0887a3e0a7d6f5e9d0dba7c53861da3eee9
products:
  - Industry Solutions
---

# ContextAttrHydrationDetail

Represents the SOQL (database) queries that fetch data for a chosen attribute from the input schema. This object is available in API version 59.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ContextAttributeMappingId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The context attribute mapping record that's associated with the attribute hydration detail.

  This field is a relationship field.

- **Relationship Name**: ContextAttributeMapping
- **Relationship Type**: Lookup
- **Refers To**: ContextAttributeMapping

### ManageableState

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package.
- **Possible values**:

  - `beta`—Managed-Beta
  - `deleted`—Managed-Proposed-Deleted
  - `deprecated`—Managed-Proposed-Deprecated
  - `deprecatedEditable`—SecondGen-Installed-Deprecated
  - `installed`—Managed-Installed
  - `installedEditable`—SecondGen-Installed-Editable
  - `released`—Managed-Released
  - `unmanaged`—Unmanaged

### ObjectName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the object used for the attribute hydration detail.

### ParentHydrationDetailId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The parent hydration detail attribute. Based on the attribute mapping, there can be more than one hydration information sources.

  This field is a relationship field.

- **Relationship Name**: ParentHydrationDetail
- **Relationship Type**: Lookup
- **Refers To**: ContextAttrHydrationDetail

### QueryAttribute

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The SOQL or query that is the source of the hydration.

### InheritedFrom

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The name of the parent context attribute hydration detail that's used to derive the current context attribute hydration detail. This field is available in API version 60.0 and later.
