---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 069d732a5225b77fee031a3d00b7b5e1be17f181bb9072d9a36fe2d971fbb0e9
title: ServiceInfoResponseCoverage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-serviceinforesponsecoverage.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforesponsecoverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 699917d7300be78fcc98bc73a1199bef697cc813350992d58ad41b9935a04dde
products:
  - Health
---

# ServiceInfoResponseCoverage

Represents coverage details about a service information response. For example, if additional information or documentation is required for the coverage to be provided. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssertionDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date on which the coverge assertion was made.

### CoverageAssertionIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier of the coverage assertion.

### CoverageIndicator

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies if the requested service is covered under the insurance plan.
-   **Possible values**:

    -   `conditional`
    -   `covered`
    -   `not-covered`

### CoveragePlanTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of plan the coverage assertion falls under.

    This field is a polymorphic relationship field.

-   **Relationship Name**: CoveragePlanType
-   **Refers To**: CodeSet, CodeSetBundle, PurchaserPlan

### DocRequiredReason

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies why the additional documentation is required for coverage to be provided.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the record was last viewed.

### MemberPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The member plan associated with the service information response coverage.

    This field is a relationship field.

-   **Relationship Name**: MemberPlan
-   **Refers To**: MemberPlan

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PreapprovalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier of the preapproval, if satisfied.

### PreapprovalRequirementInd

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies if preapproval is required for coverage to be provided.

### ReferenceUrl

-   **Type**: url
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The URL of the reference used for determining the coverage information.

### RequiredAddlInfoType

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies the type of additional information required for coverage to be provided. For example, the performer and location of the service.

### RequiredDocumentationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of additional documentation required for coverage to be provided.
-   **Possible values**:

    -   `admin`
    -   `clinical`
    -   `conditional`

### ServiceInformationResponseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The associated service information response.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ServiceInformationResponse
-   **Refers To**: ServiceInformationResponse

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ServiceInfoResponseCoverageChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [ServiceInfoResponseCoverageFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ServiceInfoResponseCoverageHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ServiceInfoResponseCoverageShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

