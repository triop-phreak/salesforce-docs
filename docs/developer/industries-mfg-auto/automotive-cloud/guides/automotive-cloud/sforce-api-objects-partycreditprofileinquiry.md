---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9ca5d1d709c08ff8e0e704d8a17a0e3605102ffefefbea701b0f1cb85127905
title: PartyCreditProfileInquiry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-partycreditprofileinquiry.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-partycreditprofileinquiry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c617e480093d335f46daf1553984ee844f75371e132deecfc3db8e785c3a87e4
products:
  - Automotive
---

# PartyCreditProfileInquiry

Represents the details of inquiries made by external organizations to access a borrower's credit report. Can influence a lender's opinion of a borrower's risk profile based on the type of credit inquiries received. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `InquirerName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the inquirer.

### `InquiryDate`

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date of inquiry.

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
-   **Description**: The party credit profile associated with the inquiry. This field is a relationship field.
-   **Relationship Name**: PartyCreditProfile
-   **Relationship Type**: Master-detail
-   **Refers To**: PartyCreditProfile (the master object)

## Associated Objects



This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [PartyCreditProfileInquiryChangeEvent](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-associated-objects-change-event.md): Change events are available for the object.
-   [PartyCreditProfileInquiryHistory](https://developer.salesforce.com/docs/atlas.en-us.260.0.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.
-   [PartyCreditProfileInquiryOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.260.0.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.
-   [PartyCreditProfileInquiryShare](https://developer.salesforce.com/docs/atlas.en-us.260.0.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm): Sharing is available for the object.



