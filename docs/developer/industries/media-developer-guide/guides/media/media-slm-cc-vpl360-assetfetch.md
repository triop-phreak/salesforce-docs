---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 448aa9fe891388f27508ed665b36a912992d1761dfa03a0fc47632f0bb94dade
title: VPL360_AssetFetch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-assetfetch.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-assetfetch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07836df1dafe080ffe489c23b596b69630601d5ea13ae3a25408a361ec62dcc3
products:
  - Media
---

# VPL360_AssetFetch

This Integration Procedure fetches all the assets and products that have been ordered by the logged in subscriber.

## Sample Input


```nolang
{
	"AccountId": "0014W000021GysX"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|

## Sample Output


```nolang
{
	"AssetInfo": {
		"Asset": [{
			"TotalCost": "$30.00/Mo",
			"Recurrence": "Monthly",
			"CommitmentEndDate": "N/A",
			"BaseCancellationInProgress": false,
			"Type": "PACKAGE",
			"Subtype": "BASE",
			"ProductCode": "VPL-PlayPlus",
			"Price": "$30.00 /Mo",
			"PossibleAction": "CANCEL-ADDON",
			"Name": "Play Plus",
			"LatestBaseRecord": true,
			"DisableAction": false,
			"CustomAssetStatus": "Active",
			"BillCycleDate": "10-January-2021",
			"AssetId": "02i4W00000GQo5NQAT"
		}],
		"TotalCost": "$30.00/Mo",
		"DeviceCount": 1,
		"AddOnCount": 0
	},
	"OrderItemInfo": [{
		"orderId": "8014W000001v7LvQAI",
		"itemId": "8024W000005eZxvQAE",
		"Subtype": "SERVICE",
		"ProductCode": "VPL-ScreenPlus",
		"Price": "$10.00 /Mo",
		"PossibleAction": "REMOVE-PRODUCT",
		"Name": "Screen Plus",
		"CustomAssetStatus": "In Progress"
	}]
}

```

## Called By

-   Flows:


    -   Self care: Subscription Page

-   Components:


    -   LWC: vplS360SelfCareLanding.js


## Calls

-   Data Mapper: GetAccountAssets

-   Data Mapper: DROrderFetch


