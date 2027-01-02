---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e498417f310d7ec960aa00cc09112197b14026c9a295632798c25fd9c5f46856
title: PartyCreditProfileAlert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-partycreditprofilealert.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-partycreditprofilealert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00bf0ae08ee767cfd27fb8ba84b7aba77f85855f7bdd6aca7dbfff89e7f1fd94
products:
  - Automotive
---

# PartyCreditProfileAlert

Represents the alerts and triggers raised against a borrower's credit activities, such as sudden score changes, new accounts, and payment defaults. Aids in detecting fraud, identifying borrower errors, and facilitating verification processes. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the alert.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### `PartyCreditProfileId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The party credit profile associated with the alert. This field is a relationship field.
-   **Relationship Name**: PartyCreditProfile
-   **Relationship Type**: Master-detail
-   **Refers To**: PartyCreditProfile (the master object)

### `Type`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of alert. Possible values are: `Address Mismatch`, `Fraud`, `Identity Mismatch`, or `OFAC`.

## Associated Objects



This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [PartyCreditProfileAlertChangeEvent](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-associated-objects-change-event.md): Change events are available for the object.
-   [PartyCreditProfileAlertHistory](https://developer.salesforce.com/docs/atlas.en-us.260.0.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.
-   [PartyCreditProfileAlertOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.260.0.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.
-   [PartyCreditProfileAlertShare](https://developer.salesforce.com/docs/atlas.en-us.260.0.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm): Sharing is available for the object.



