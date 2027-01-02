---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c514a3b94644a69af34cd685bb5e6ea2d85eef8224b993d6266992f1125640f4
title: GiftCmtChangeAttrLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-api-objects-giftcmtchangeattrlog.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-giftcmtchangeattrlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55484f22fec014ee52a65da569fa9a90466a26b4ca98f7e97ba8733836ce3c38
products:
  - Nonprofit
---

# GiftCmtChangeAttrLog

Represents the history of changes to a Gift Commitment over time with attribution to the source campaign or source code attributed to that change. This object is available in API version 60.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Fundraising Access license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### CampaignId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The campaign associated with this commitment.

  This field is a relationship field.

- **Relationship Name**: Campaign
- **Relationship Type**: Lookup
- **Refers To**: Campaign

### ChangePerDayAmount

- **Type**: currency
- **Properties**: Create, Filter, Sort, Update
- **Description**: The change in amount of the commitment converted to amount per day.

### ChangeStatus

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the change to the commitment.
- **Default value**: `Upgrade`
- **Possible values**:

  - `Downgrade`
  - `Neutral`
  - `Pause`
  - `Resume`
  - `Upgrade`

### ChangeType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of change to the commitment. It’s value is populated based on the current schedule and the schedule before it.
- **Default value**: `Frequency`
- **Possible values**:

  - `Amount`- When the amount changes, comparing the actual amount on the schedule.
  - `Frequency`- When the Transaction Interval or Transaction Period changes.
  - `Frequency and Amount`- When both the interval and the amount changes. Applies when the first commitment is scheduled, the current schedule is paused or when a paused schedule is resumed.

### EffectiveDate

- **Type**: date
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The effective date for the commitment change.

### GiftCommitmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The commitment associated with this gift commitment schedule.

  This field is a relationship field.

- **Relationship Name**: GiftCommitment
- **Relationship Type**: Master-Detail
- **Refers To**: GiftCommitment

### GiftCommitmentScheduleId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The gift commitment schedule associated with the gift transaction.

  This field is a relationship field.

- **Relationship Name**: GiftCommitmentSchedule
- **Relationship Type**: Lookup
- **Refers To**: GiftCommitmentSchedule

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the gift commitment schedule.

### OutreachSourceCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The outreach source code associated with this gift commitment attribution change log.

  This field is a relationship field.

- **Relationship Name**: OutreachSourceCode
- **Relationship Type**: Lookup
- **Refers To**: OutreachSourceCode

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GiftCmtChangeAttrLogFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [GiftCmtChangeAttrLogHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
