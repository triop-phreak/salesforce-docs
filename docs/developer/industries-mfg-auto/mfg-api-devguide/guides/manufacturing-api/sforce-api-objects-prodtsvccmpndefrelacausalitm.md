---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80c6610508b604501b6924109be35fd0ed2c87b43305ea5ffd6bc9e8587980e8
title: ProdtSvcCmpnDefRelaCausalItm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-prodtsvccmpndefrelacausalitm.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-prodtsvccmpndefrelacausalitm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5d8530ee97e4d2d02aef1328d89279e361fbef7713730446f56561c4cb3593d
products:
  - Manufacturing
---

# ProdtSvcCmpnDefRelaCausalItm

Represents information about the cause associated with a product service campaign definition. Helps to efficiently identify and map faulty parts to the products that need to be repaired or replaced through the product service campaign. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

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
-   **Description**: The name of the product service campaign definition related causal item.

### ProdtSvcCmpnGrpDefCausalItmId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product service campaign group definition cause associated with the product service campaign definition related causal item.

    This field is a relationship field.

-   **Relationship Name**: ProdtSvcCmpnGrpDefCausalItm
-   **Refers To**: ProdtSvcCmpnGrpDefCausalItm

### ProductSvcCampaignDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The product service campaign definition associated with the product service campaign definition related causal item.

    This field is a relationship field.

-   **Relationship Name**: ProductSvcCampaignDef
-   **Relationship Type**: Master-detail
-   **Refers To**: ProductSvcCampaignDef (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ProdtSvcCmpnDefRelaCausalItmChangeEvent](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[ProdtSvcCmpnDefRelaCausalItmHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

