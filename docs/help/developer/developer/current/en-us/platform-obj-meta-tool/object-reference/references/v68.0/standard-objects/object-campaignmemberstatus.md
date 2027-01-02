---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb797a3c163f650aa4b67b10705ff50aa3d667283a75a5a5748f3904400c6429
title: CampaignMemberStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-campaignmemberstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignmemberstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8b9e6c92cc36eccc053d9cba95d01f64bc2233a2af5ea494d11dd616626bc7c
products:
  - Salesforce Platform
---
# CampaignMemberStatus

One or more member status values defined for a campaign.

## Version

Introduced in API version 8.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Customer Portal users can't access this object.
- You can't delete a CampaignMemberStatus if that status is designated as the default status or if the status is currently used in a Campaign.

## Fields

### CampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the campaign associated with this member status.
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### HasResponded

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this status is equivalent to “Responded” (`true`) or not (`false`). Beginning with API version 39.0, at least one `CampaignMemberStatus` on each campaign must have a `hasResponded` value of `true`.
- **Default value:** false

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this status is the default status (`true`) or not (`false`). Beginning with API version 39.0, there must be a default CampaignMemberStatus defined for every campaign.
- **Default value:** false

### Label

- **Type:** string
- **Properties:** Create, Filter, Sort, Update
- **Description:** Label for the status in the picklist. Limited to 765 characters.

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Unique number order where this campaign member status appears in the picklist.

## Usage

Use this object to create picklist items for the member status in a campaign.

This object is defined only for those organizations that have the marketing feature and valid marketing licenses. In addition, the object is accessible only to those users that are enabled as marketing users. If the organization does not have the marketing feature or valid marketing licenses, this object does not appear in a `describeGlobal()` call, and you can't use `describeSObjects()` or `query()` with the CampaignMember object.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CampaignMemberStatusChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 46.0.

