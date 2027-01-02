---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0c972063f4199651a8e1746388dba344fd61ebca6740e13ef25febfbf85d506
title: ConnectApi.DatacloudPurchaseUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-datacloud-purchase-usage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-datacloud-purchase-usage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2e3b0e2f7abe6c03011841f8fdd1c4c7816036cae99e7f9f2d7b3f2ba98079e
products:
  - Salesforce Platform
---

# ConnectApi.DatacloudPurchaseUsage

Information about Data.com point usage for monthly and list pool users.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`listpoolCreditsAvailable`|Integer|The points or credits that are available in a pool of credits for your organization. This pool of credits can be used by any List Pool User in your organization.|32.0|
|`listpoolCreditsUsed`|Integer|The points or credits that have been used from a pool of credits that are used by List Pool Users to purchase records.|32.0|
|`monthlyCreditsAvailable`|Integer|The total credits that are assigned to a Monthly User. Unused credits expire at the end of each month.|32.0|
|`monthlyCreditsUsed`|Integer|The credits that are used by a Monthly User for the current month.|32.0|

