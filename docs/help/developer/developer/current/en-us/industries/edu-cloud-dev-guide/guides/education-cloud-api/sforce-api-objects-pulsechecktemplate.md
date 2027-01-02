---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3defefd81651d7913b98867ab66b495a1bb02dbb9d9da9cb0160c4e2891cee74
title: PulseCheckTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-pulsechecktemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-pulsechecktemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5efa2ef1c8fc505cd2fda795a8a471d7d2f1e6e524f45fa7e9fc514ed4aeed4f
products:
  - Education
---

# PulseCheckTemplate

Represents a common template used to create Pulse Check records. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentQuestionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The primary assessment question associated with the Pulse Check Template.

    This field is a relationship field.

-   **Relationship Name**: AssessmentQuestion
-   **Refers To**: AssessmentQuestion

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the category of the Pulse Check.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency associated with the Pulse Check.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the Pulse Check Template.

### ExpiryInDays

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of days the Pulse Check is active.

### IsRecurring

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the Pulse Check is recurring (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Pulse Check Template.

### Occurrences

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of occurrences of the Pulse Check.

### OmniProcessId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Omnistudio Process associated with the Pulse Check Template.

    This field is a relationship field.

-   **Relationship Name**: OmniProcess
-   **Refers To**: OmniProcess

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RecurrenceFrequency

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the frequency that the Pulse Check occurs.
-   **Possible values**:

    -   `Biweekly`
    -   `Half-Yearly`—Half Yearly
    -   `Monthly`
    -   `Quarterly`
    -   `Weekly`
    -   `Yearly`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PulseCheckTemplateHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [PulseCheckTemplateOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [PulseCheckTemplateShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

