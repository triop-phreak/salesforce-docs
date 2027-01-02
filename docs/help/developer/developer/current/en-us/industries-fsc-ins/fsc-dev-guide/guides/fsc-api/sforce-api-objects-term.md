---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7aa14a3067e5450546afee84917bdcba466c51e6285aa159294bcd4a768caf34
title: Term
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-term.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-term.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8112e39cce81ef8455651369c85e1e3ba450e97dfe991949fed3212a033eb9d6
products:
  - Financial Services
---

# Term

Represents a term or condition applied for a loan application or a collateral. This object is available in API version 62.0 and later. Available with Digital Lending permission set.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description for the term offered.

### EffectiveFromDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The effective start date of the term.

### EffectiveToDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The expiration date of the term.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the term offered is active.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the associated location was last modified.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the associated location was last viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the term.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Owner ID of the term.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Subtype

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the subtype of a term offered.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of a term offered.
-   **Possible values**:

    -   `Additional Details`

