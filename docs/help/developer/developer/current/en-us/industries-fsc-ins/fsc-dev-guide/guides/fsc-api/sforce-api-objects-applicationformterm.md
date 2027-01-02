---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60aa2137f12a34ac031e8c225596d7ec698e996b91b8e48b7d01f72304f84527
title: ApplicationFormTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-applicationformterm.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-applicationformterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c86dd4f314428a9b65a8e03dbf5f0a256eefb80fa4ed53c1c51368c98ba5b7ad
products:
  - Financial Services
---

# ApplicationFormTerm

Represents the terms associated with an application form for a loan or a lease. This object is available in API version 62.0 and later. Available with Digital Lending permission set.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationFormId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: A form that captures the applicant requirements for a financial product application.

    This field is a relationship field.

-   **Relationship Name**: ApplicationForm
-   **Relationship Type**: Master-detail
-   **Refers To**: ApplicationForm (the master object)

### EffectiveEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date till which a term is related to an application form.

### EffectiveStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which a term is related to an application form.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the application form term is active (true), or not (false).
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
-   **Description**: Name of the application form term.

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product or proposal related to an application form term.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ReferenceRecord
-   **Refers To**: ApplicationFormProduct, ApplicationFormProductProposal

### TermDetail

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A detailed description about the term related to an application form that's referenced during the decisioning process.

### TermId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: A term related to an application form that represents conditions offered to the customer.

    This field is a relationship field.

-   **Relationship Name**: Term
-   **Refers To**: Term

