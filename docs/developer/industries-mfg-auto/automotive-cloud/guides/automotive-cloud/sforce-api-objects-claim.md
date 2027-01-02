---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc9f6aec1a3dd3576ed47ab64c189a31a9ba195cf748fc96ed10592d2508bd5d
title: Claim
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-claim.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-claim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b6b2cc2077647dbc2d229a311fd84ff6983828dbefb56606e7bb4d421baf8c1
products:
  - Automotive
---

# Claim

Represents a warranty Claim submitted by a partner to a manufacturer, or a supplier recovery claim submitted by the manufacturer to a supplier. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Warranty Lifecycle Management must be enabled.

## Fields

### `AccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the account related to the claim. This field is a relationship field.
-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### `ClaimReason`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason for initiating the claim.

### `ClaimReasonType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The category to which the claim reason belongs. Possible values are: `Accident`, or `Natural Disaster`.

### `ClaimType`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of the claim. Possible values are: The default value is `Warranty Claim`. `Pre Warranty Authorization`, or `Warranty Claim`.

### `ClaimTypeCode`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type code of the claim. Possible values are: The default value is `Warranty Claim`. `PreWarrantyAuthorization`, `SupplierRecoveryClaim`, or `WarrantyClaim`.

### `FinalizedDate`

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date on which the claim was marked resolved, with claim status as approved or rejected.

### `FnolChannel`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The channel through which the loss was reported. Possible values are: `Chatbot`, `Mobile`, `Phone`, or `Web`.

### `IsClosed`

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the claim has been closed (`true`) or not (`false`). The default value is `false`.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The claim number in the claims management system.

### `OwnerId`

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### `RelatedClaimId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the claim related to this claim. This field is a relationship field.
-   **Relationship Name**: RelatedClaim
-   **Relationship Type**: Lookup
-   **Refers To**: Claim

### `Severity`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The severity of the claim. Possible values are: `High`, `Low`, or `Medium`.

### `Status`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the claim. Possible values are: The default value is `Draft`.

-   `Approved`
-   `Draft`
-   `Manual Review Needed`
-   `Rejected`
-   `Requested Information`
-   `Submitted`
-   `Under Review`

### `Summary`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the claim.

### `TotalAdjustedAmount`

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The claim amount that was approved. This field is a calculated field.

### `TotalClaimedAmount`

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total amount being claimed. This field is a calculated field.

### `UsageType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The usage type of the Claims record. Possible values are:

-   `Automotive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [ClaimChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [ClaimFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [ClaimHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.
-   [ClaimOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.
-   [ClaimShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm): Sharing is available for the object.

