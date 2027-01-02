---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff6b952175958374317e3e5239c3c8082abf5bf1c177f5d3f2731c600d557978
title: CommSubConsentCmplSnpsht
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-commsubconsentcmplsnpsht.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-commsubconsentcmplsnpsht.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00e358999bcbade9fe387056f241720ffc2cddfd24fd9130a7928ad3cbf108ef
products:
  - Life Sciences
---

# CommSubConsentCmplSnpsht

Represents the snapshot of compliance information that’s captured at the time of consent of the communication subscription. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### AccountRestrictedProdtList

- **Type**: textarea
- **Properties**: Create, Nillable
- **Description**: The list of restricted products associated with the consent giver at the time of consent.

### AccountTerrRstrcProdtList

- **Type**: textarea
- **Properties**: Create, Nillable
- **Description**: The list of territory restricted products associated with the consent giver at the time of consent.

### ConsentDocumentReference

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The reference ID of an external document, such as a paper consent form, used to record this consent capture.

### ConsentGiverId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The ID of the person who gave consent to the communication subscription.

  This field is a polymorphic relationship field.

- **Relationship Name**: ConsentGiver
- **Refers To**: Account, Contact, Individual, User

### DisclaimerText

- **Type**: textarea
- **Properties**: Create, Nillable
- **Description**: The disclaimer information agreed upon by the consent giver.

### IsVerbalConsent

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether verbal consent was used as the proof for this consent capture.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ReceiptRequestStatus

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the request raised by the consent giver requesting for the receipt with the consent and compliance information.
- **Default value**: `NotRequested`
- **Possible values**:

  - `NotRequested`
  - `ReceiptSent`
  - `Requested`

### SourceRequestRecordId

Reserved for future use.

### TermsAndConditionsText

- **Type**: textarea
- **Properties**: Create, Nillable
- **Description**: The terms and conditions information agreed upon by the consent giver.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CommSubConsentCmplSnpshtChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [CommSubConsentCmplSnpshtFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [CommSubConsentCmplSnpshtHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [CommSubConsentCmplSnpshtShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
