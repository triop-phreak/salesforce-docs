---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f59b257f7934acce0569a90d8d9564c834c761e0ee136d18682a01298bbd3c0
title: LifeSciDataChgPersonaDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescidatachgpersonadef.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescidatachgpersonadef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1cfedd2851bf768e6e1a91b893b7fd2d417318f8fa6ff0dc2cc912e5e2adb04
products:
  - Life Sciences
---

# LifeSciDataChgPersonaDef

Represents the configuration of data updates for the object by persona.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ChangeUpdateType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies whether the requested changes are applied immediately at the field level, to all managed fields, or if the changes don’t apply until the request is approved.
-   **Default value**: `DoNotApplyChangesImmediately`
-   **Possible values**:

    -   `ApplyChangesByField`—Apply Changes By Field
    -   `ApplyChangesImmediately`—Apply Changes Immediately
    -   `DoNotApplyChangesImmediately`—Do Not Apply Changes Immediately

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Determines whether the configuration record for the data change request is active (`true`) or not (`false`).
-   **Default value**: `false`

### LifeSciDataChgRqstDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The data change definition associated with the object.

    This field is a relationship field.

-   **Relationship Name**: LifeSciDataChgRqstDef
-   **Relationship Type**: Master-detail
-   **Refers To**: LifeSciDataChangeDef (the master object)

### ProfileId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The user profile associated with the data change definition.

    This field is a relationship field.

-   **Relationship Name**: Profile
-   **Refers To**: Profile

