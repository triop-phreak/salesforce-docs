---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bef18d09607fb225bc510cbd2e290441456a3a40f7336831a182d78ee2ce69c3
title: WorkRewardFund
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/retired-objects/object-workrewardfund.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workrewardfund.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b5bf447f5d5c19b6f131a8b77d8dc496a1cb085eb36fb41ae4116427242af82
products:
  - Salesforce Platform
---

# WorkRewardFund

Represents a Reward Fund and describes the Reward Fund attributes.

**important:** The original WDC (legacy Work.com) feature is retired. This object remains in the API but is unavailable to most orgs. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

To use the Rewards feature, including WorkRewardFund and WorkReward, you must have the Reward permission enabled. To create Rewards, the user must have Create on WorkRewardFund, which is not a standard permission.

## Additional Considerations and Related Objects

[WorkReward](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workreward.md) is a lookup to WorkRewardFund. WorkRewardFund must have at least one WorkReward record available. Each WorkBadgeDefinition with a RewardFundId is a “Reward Badge.”

## Fields

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the WorkRewardFund is active (`true`) or not (`false`).

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The time stamp that indicates when the current user last viewed a record that is related to this WorkRewardFund.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The time stamp that indicates when the current user last viewed this WorkRewardFund. If this value is null, this record might have been only referenced (`LastReferencedDate`) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. Name of the Reward Fund.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Salesforce unique ID of User who is the Owner of the WorkRewardFund record.

### RewardFundTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Salesforce unique ID of the WorkRewardFundType that is associated with the WorkRewardFund.

### TotalCodeCount

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Total reward codes that are available in the WorkRewardFund. Derived from WorkReward records that are associated with the WorkRewardFund.

### Type

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: RewardType of the WorkRewardFund. Default is Amazon.com.

### UsedCodeCount

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Total reward codes that are used in the WorkRewardFund. Derived from the total assigned WorkReward records that are associated with the WorkRewardFund.

### Value

- **Type**: currency
- **Properties**: Create, Filter, Sort, Update
- **Description**: Value of each of the reward codes in the WorkRewardFund.

## Associated Objects

This object has these associated objects. Unless noted, they are available in the same API version as this object.

- [WorkRewardFundFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)
- [WorkRewardFundHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

  **important:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

- [WorkRewardFundOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

  **important:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

- [WorkRewardFundShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)
