---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: babf1c7abc901cf3afbccc1c60fb615bfdb3bfed814eeb4c2faa852ace15f160
title: ProdtSvcCmpnPreferredPartner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-prodtsvccmpnpreferredpartner.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-prodtsvccmpnpreferredpartner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cc393f9edc0d3bc385f44a677e7044e49358446e7917f4fe99453ef7d4e958d
products:
  - Manufacturing
---

# ProdtSvcCmpnPreferredPartner

Represents information about the most appropriate partner to execute a product service campaign within a specific geographic area. Helps to map and allocate service providers to minimize costs and turnaround time,facilitating efficient execution of the product service campaign. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account associated with the product service campaign preferred partner.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The point of contact for the product service campaign preferred partner.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Refers To**: Contact

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location of the product service campaign preferred partner.

    This field is a relationship field.

-   **Relationship Name**: Location
-   **Refers To**: Location

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product service campaign preferred partner.

### PartnerPrefOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The order of preference for the product service campaign preferred partner.

### ProductServiceCampaignId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The product service campaign associated with the product service campaign preferred partner.

    This field is a relationship field.

-   **Relationship Name**: ProductServiceCampaign
-   **Relationship Type**: Master-detail
-   **Refers To**: ProductServiceCampaign (the master object)

### Role

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The role of the product service campaign preferred partner, such as a supplier.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ProdtSvcCmpnPreferredPartnerChangeEvent](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[ProdtSvcCmpnPreferredPartnerHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

