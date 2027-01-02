---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f92f21a00f853aab39fda65896fb6e8396de591f6291e7ff1d057b98af01549
title: ClaimCoverage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-claimcoverage.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-claimcoverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 964052d5e8f992ea3258cfc6470ab2283e033d2746bd27827fac8cb274a94d5c
products:
  - Manufacturing
---

# ClaimCoverage

Represents a causal part in a defective asset that requires repair or replacement. This object is available in Manufacturing Cloud in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetWarrantyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The asset warranty ID of the defective asset in the associated claim item.

    This field is a relationship field.

-   **Relationship Name**: AssetWarranty
-   **Relationship Type**: Lookup
-   **Refers To**: AssetWarranty

### CausalPartId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the product part that causes the issues related to the claim.

    This field is a relationship field.

-   **Relationship Name**: CausalPart
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ClaimId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the claim record associated with this claim coverage.

    This field is a relationship field.

-   **Relationship Name**: Claim
-   **Relationship Type**: Lookup
-   **Refers To**: Claim

### ClaimItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the claim item record associated with the claim coverage.

    This field is a relationship field.

-   **Relationship Name**: ClaimItem
-   **Relationship Type**: Lookup
-   **Refers To**: ClaimItem

### ClaimParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the claim participant record associated with this claim coverage.

    This field is a relationship field.

-   **Relationship Name**: ClaimParticipant
-   **Relationship Type**: Lookup
-   **Refers To**: ClaimParticipant

### CoverageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of claim coverage.
-   **Possible values**:

    -   `Extended Warranty`
    -   `None`
    -   `Standard Warranty`

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the coverage for the claim.

### ExtlWorkOrderReference

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier of the work order.

### FaultCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code ID that uniquely identifies the fault caused by the part.

    This field is a relationship field.

-   **Relationship Name**: FaultCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the claim coverage.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the record owner.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ProductRelatedMaterialId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the Product Related Material record that defines the association between the causal part and the product associated with the claim.

    This field is a relationship field.

-   **Relationship Name**: ProductRelatedMaterial
-   **Relationship Type**: Lookup
-   **Refers To**: ProductRelatedMaterial

### RelatedClaimCoverageId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The claim coverage against which the supplier recovery claim is created.

    This field is a relationship field.

-   **Relationship Name**: RelatedClaimCoverage
-   **Relationship Type**: Lookup
-   **Refers To**: ClaimCoverage

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of a claim coverage.
-   **Possible values**:

    -   `Approved`
    -   `Closed`
    -   `Open`
    -   `Rejected`

### TotalAdjustedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total amount that's adjusted in a claim.

    This field is a calculated field.


### TotalClaimedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total amount being claimed.

    This field is a calculated field.


