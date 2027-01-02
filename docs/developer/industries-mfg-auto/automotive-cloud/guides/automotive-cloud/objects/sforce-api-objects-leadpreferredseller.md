---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8738c4298fa508bf4f815122f926e2e0647b3a5f3ffbf342b6022d984cbe5c06
title: LeadPreferredSeller
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-leadpreferredseller.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-leadpreferredseller.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 559dc939d9b2ddb4a78e2d17f1faaf73ad56fa2ac09a320b93a6ccf111bd8e5d
products:
  - Automotive
---

# LeadPreferredSeller

Represents the relationship between a lead and the dealer account that the lead selects, or the relationship between a lead and the account that provides the lead. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The associated Account record. This field is a relationship field.
-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### `AccountRole`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The role of the Account in relation to the associated Lead, such as the Lead's preferred dealer or lead provider. Possible values are:

-   `Dealer`
-   `LeadProvider`—Lead Provider

### `ContactId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The associated Contact record. This field is a relationship field.
-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### `LeadId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The associated Lead record. This field is a relationship field.
-   **Relationship Name**: Lead
-   **Relationship Type**: Lookup
-   **Refers To**: Lead

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the lead preferred seller.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [LeadPreferredSellerChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [LeadPreferredSellerFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [LeadPreferredSellerHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

