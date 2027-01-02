---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fea31253a90eea3db8afad6a253b18709967bfe5552217237da381ce7402f9d
title: WorkRewardFundType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/retired-objects/object-workrewardfundtype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workrewardfundtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d9c08935f53c6de97fce795d081444f173b72db786d0554e55416db567bb4fc
products:
  - Salesforce Platform
---

# WorkRewardFundType

Represents the type of WorkRewardFund object.

**important:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CreditSystem

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The credit system that is used by the WorkRewardFundType object (gift codes or points). If points are selected, the reward message will not consider the `CurrencyCode` field.

### CurrencyCode

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The currency code of the WorkRewardFundType

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Whether the WorkRewardFundType is active and available in the UI

### IsPredefined

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Whether the WorkRewardFundType is predefined (`true`) or not (`false`)

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The time stamp that indicates when the current user last viewed a record that is related to this WorkRewardFundType.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The time stamp that indicates when the current user last viewed this WorkRewardFundType. If this value is null, this record might have been only referenced (`LastReferencedDate`) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the WorkRewardFundType

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the WorkRewardFundType owner

### RedemptionDisclaimer

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The redemption disclaimer text for the WorkRewardFundType

### RedemptionInfo

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Redemption text for the WorkRewardFundType

### RedemptionUrl

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The URL that’s linked to the redemption

### UploadCodeColumn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The column where the reward code is contained in the CSV file. The upload uses the second value by default.

### UploadValueColumn

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The column where the reward value is contained in the CSV file. The upload uses the third column by default.

## Associated Objects

This object has these associated objects. Unless noted, they are available in the same API version as this object.

- [WorkRewardFundTypeFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)
- [WorkRewardFundTypeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

  **important:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

- [WorkRewardFundTypeOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

  **important:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

- [WorkRewardFundTypeShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)
