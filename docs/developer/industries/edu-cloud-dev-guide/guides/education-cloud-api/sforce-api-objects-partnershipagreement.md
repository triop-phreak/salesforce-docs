---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 847aef1c4c4cb02b4a5b2ee88abb02add12b76f4d66bcf0e2ed155485be0125a
title: PartnershipAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-partnershipagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-partnershipagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9065a6225c0844ea3a6086a8e00fcc6c953773f17caf492bf0b3e5f0321d1c4
products:
  - Education
---

# PartnershipAgreement

Represents a formal, renewable agreement that defines and governs an institution’s relationship with an external organization, including the scope, duration, and expected outcomes of corporate, research, and workforce partnerships. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The organization that's associated with the partnership agreement.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the category of the partnership agreement, for example, training agreement.
-   **Possible values**:

    -   `Advisory/Board`
    -   `Community Partnership`
    -   `Hiring Partnership`
    -   `Legislative Partnership`
    -   `Research Collaboration`
    -   `Training Agreement`

### ContractId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contract that's associated with the partnership agreement.

    This field is a relationship field.

-   **Relationship Name**: Contract
-   **Refers To**: Contract

### DataClassification

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the data classification of partnership agreement, for example, HIPAA.
-   **Possible values**:

    -   `ExportControl`
    -   `FERPA`
    -   `HIPAA`
    -   `IRB`
    -   `NoData`

### DepartmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The department that's associated with the partnership agreement.

    This field is a relationship field.

-   **Relationship Name**: Department
-   **Refers To**: Account

### DetailedSummary

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The detailed summary of the partnership agreement.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the partnership agreement.

### EngagementModel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the engagement model of the partnership agreement, for example, grant.
-   **Possible values**:

    -   `Consortium`
    -   `Gift`
    -   `Grant`
    -   `MOU`
    -   `Master Agreement`
    -   `Pilot`
    -   `Vendor`

### HasSponsoredResearch

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the partnership agreement includes a research component.
-   **Default value**: `false`

### ImpactScore

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The partnership impact score.

### IndicatorAssignmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The indicator assignment that's associated with the partnership agreement.

    This field is a relationship field.

-   **Relationship Name**: IndicatorAssignment
-   **Refers To**: IndicatorAssignment

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the partnership agreement.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RenewalDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The next renewal date of the partnership agreement.

### ShortSummary

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The short summary of the partnership agreement.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The start date of the partnership agreement.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the partnership agreement, for example, on hold.
-   **Possible values**:

    -   `Active`
    -   `Completed`
    -   `On Hold`
    -   `Pending Renewal`
    -   `Prospecting`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartnershipAgreementChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [PartnershipAgreementShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

