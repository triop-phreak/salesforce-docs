---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbe562a75cef7e77c2bc9fdea1b3f61eb3a71fd0e6b007864e78b3fc16ab2a6f
title: GiftAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/fundraising-api-objects-giftagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-giftagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6c064430a378db911eda4e453a63863e90fb6faff4047787a3dae1f1dbe2657
products:
  - Nonprofit
---

# GiftAgreement

The agreement to accept a gift. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Fundraising Access license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: A person, household, or organization associated with the gift agreement.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The case associated with the gift agreement.

  This field is a relationship field.

- **Relationship Name**: Case
- **Refers To**: Case

### ComplianceStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of compliance review for the gift.
- **Possible values**:

  - `Compliant`
  - `In Review`
  - `Noncompliant`
  - `Not Yet Submitted`
  - `Requires Modification`

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A contact for the gift agreement.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Refers To**: Contact

### ContractId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The contract associated with the gift agreement.

  This field is a relationship field.

- **Relationship Name**: Contract
- **Relationship Type**: Master-detail
- **Refers To**: Contract (the master object)

### GiftAgreementTitle

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The title of the gift agreement.

### GiftType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of gift.
- **Possible values**:

  - `Capital Campaign`
  - `In Development`
  - `Major Gift`
  - `Other Gift Concept`
  - `Planned Gift`
  - `Program and Support Gift Concept`
  - `Specialized Gift`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**:

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**:

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The ID of the gift agreement record.

### TotalGiftValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total monetary value of the gift as stated in the gift agreement.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GiftAgreementChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [GiftAgreementFeed](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [GiftAgreementHistory](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [GiftAgreementOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [GiftAgreementShare](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
