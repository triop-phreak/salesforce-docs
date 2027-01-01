---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7a06897162713dfdd948b0b9325c3440cce1b54c70aa2c69b5292373af270537
title: ConnectApi.DatacloudPurchaseUsage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_datacloud_purchase_usage.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_datacloud_purchase_usage.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe93fde083a2dfe7bc847e48070965463229082cd203ed78aa55a73d74af68af
description: Information about Data.com point usage for monthly and list pool users.
---
# ConnectApi.DatacloudPurchaseUsage

Information about Data.com point usage for monthly and list pool users.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| listpoolCreditsAvailable | Integer | The points or credits that are available in a pool of credits for your organization. This pool of credits can be used by any List Pool User in your organization. | 32.0 |
| listpoolCreditsUsed | Integer | The points or credits that have been used from a pool of credits that are used by List Pool Users to purchase records. | 32.0 |
| monthlyCreditsAvailable | Integer | The total credits that are assigned to a Monthly User. Unused credits expire at the end of each month. | 32.0 |
| monthlyCreditsUsed | Integer | The credits that are used by a Monthly User for the current month. | 32.0 |