---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87d068bd64ab190169f105f9d68f4b61d757ea638d4153bf7c8cddf84d0e6910
title: MarketingLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-marketinglink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketinglink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 064fff13f888d4e83543a6a4c051d0571068bb31bd3af8f1e5a87f890f7510cd
products:
  - Salesforce Platform
---
# MarketingLink

Represents an Account Engagement marketing link record, either a custom redirect or a file, that has been synced to Salesforce.

## Version

Introduced in API version 42.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- To access this object, your org must use Account Engagement and users need the CRM User or Sales User permission set.

## Fields

### CampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the related campaign.
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### MarketingLinkContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 48.0
- **Relationship name:** MarketingLinkContent
- **Relationship type:** relationship
- **Refers to:** MarketingLinkContent

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the marketing link.

### PardotAsset

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0

### PardotExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 45.0

### PardotTenant

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0

### PublicLink

- **Type:** url
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 48.0

### TargetUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The target URL of the marketing link.

### TotalTrackedLinkClicks

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of clicks for the redirect. Includes clicks from visitors and identified prospects. When a person clicks the link multiple times, each click is counted in this number.
- **Default value:** 0

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 43.0
- **Description:** Specifies the type of marketing link record, either a custom redirect or file.

### UniqueTrackedLinkClicks

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of unique clicks for the redirect. Includes clicks from visitors and identified prospects. Only the first click is counted in this number.
- **Default value:** 0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MarketingLinkFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

