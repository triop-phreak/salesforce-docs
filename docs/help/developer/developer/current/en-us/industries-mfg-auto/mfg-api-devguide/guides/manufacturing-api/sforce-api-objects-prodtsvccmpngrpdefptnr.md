---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b794439715483eba3ff1731e2a18798fd5cd27fcf0027a10c63eb7714a67df2c
title: ProdtSvcCmpnGrpDefPtnr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-prodtsvccmpngrpdefptnr.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-prodtsvccmpngrpdefptnr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0eaab271d46d15f36c26e93fc89d3762a73bd2df8b6cc5e53f1357ff3e73eb68
products:
  - Manufacturing
---

# ProdtSvcCmpnGrpDefPtnr

Represents information about the coordinating partner, such as a supplier or a distributor, that needs to be communicated regarding a particular product service campaign. Stores the granular details related to the partner, such as the channel of communication with them, facilitating efficient execution of the product service campaign. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The associated account of the partner.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### EngagementChannelTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The channel of communication with the partner.

    This field is a relationship field.

-   **Relationship Name**: EngagementChannelType
-   **Refers To**: EngagementChannelType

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product service campaign group definition partner.

### PointOfContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The point of contact for the partner.

    This field is a relationship field.

-   **Relationship Name**: PointOfContact
-   **Refers To**: Contact

### ProductSvcCampaignGrpDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The product service campaign group definition associated with the product service campaign group definition partner.

    This field is a relationship field.

-   **Relationship Name**: ProductSvcCampaignGrpDef
-   **Relationship Type**: Master-detail
-   **Refers To**: ProductSvcCampaignGrpDef (the master object)

### RelatedRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The associated product service campaign definition and product service campaign group definition cause records.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RelatedRecord
-   **Refers To**: ProdtSvcCmpnGrpDefCausalItm, ProductSvcCampaignDef

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The role of the partner, such as a manufacturer, supplier, or dealer.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ProdtSvcCmpnGrpDefPtnrChangeEvent](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[ProdtSvcCmpnGrpDefPtnrHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

