---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 477666efecf1230f7097f7cb4ee9a164727027ae2aa839e54cfa251e55f11f72
title: WorkReward
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/retired-objects/object-workreward.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workreward.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4fc36db104a0e6c7b238411358c4b18d24135a3da4f61819cc9ffe74271898c
products:
  - Salesforce Platform
---

# WorkReward

Used to store reward codes tied to a Reward Fund. Reward Funds must have at least one WorkReward record.

**important:** The original WDC (legacy Work.com) feature is retired. This object remains in the API but is unavailable to most orgs. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You must have the Reward permission enabled in order to use the Rewards feature, including WorkRewardFund and WorkReward.

## Additional Considerations and Related Objects

WorkReward is a lookup to [WorkRewardFund](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workrewardfund.md). WorkRewardFund must have at least one WorkReward record to be available for use. Each WorkBadge record with a `RewardId` indicates a reward badge given to a Recipient.

## Fields

### Code

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Represents a singe reward code tied to a RewardFundId.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Represents the User ID of Owner of WorkReward record

### RecipientId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Salesforce User ID for User associated with this WorkReward record.

### RedemptionDisclaimer

- **Type**: textarea
- **Properties**: Nillable
- **Description**: The disclaimer information about the WorkReward.

### RedemptionInfo

- **Type**: textarea
- **Properties**: Nillable
- **Description**: The instructions for redeeming the WorkReward.

### RedemptionUrl

- **Type**: textarea
- **Properties**: Nillable
- **Description**: The URL for redeeming the WorkReward.

### RewardFundId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Salesforce unique ID for WorkRewardFund record that is associated with WorkReward record.

### RewardFundTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Salesforce unique ID of the WorkRewardFundType associated with the WorkReward.

### Value

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The value of the WorkReward.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [WorkRewardHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

  **important:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

- [WorkRewardOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

  **important:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

- [WorkRewardShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)
