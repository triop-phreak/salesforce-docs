---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4e1c757bd3a08be313d69ce0d10d3d91fc3740573bac56f282e5055e3a3621d
title: Add Rebate Member List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/rebate-actions-add-rebate-member-list.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/rebate-actions-add-rebate-member-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ffecf044ebd94824737467f1ae5a14e1dbf5eb60d2d236723e1896681a1d805
products:
  - Sales Cloud
---

# Add Rebate Member List

Add a list of members to a rebate program. The list of rebate members is based on the accounts in the specified account list view.

This object is available in API version 51.0 and later for users with Rebate Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/addRebateMemberList`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`listViewId`|string|Required. The ID of the account list that’s specified to add rebate members.|
|`notificationPreference`|string|A text value that indicates whether notifications should be sent for successful and unsuccessful rebate member additions. Valid values include BlockSuccessEmails, BlockFailureEmails, BlockAllEmails, and AllowAllNotifications.|
|`rebateProgramId`|string|Required. The ID of the rebate program to which specified account list view is added.|
|`status`|string|Required. The status of the rebate members for the accounts in the specified list view.|

## Usage

**Sample Request**

```nolang
{
   "inputs":[{
   "listViewId":"a07B0000007qbQOIAY",
   "rebateProgramId":"x18Z1236547qbQOBCV",
   "status": "Active"
   "notificationPreference": "BlockAllEmails"
}]
}
```

**Sample Response**

```nolang
{
   "isSuccess":true
}
```

