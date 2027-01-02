---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d2a94bee081cd032eda3f8c1a139401c8bf0e21e9b22db30a85b7ce70a83f7f
title: ConnectApi.DatacloudPurchaseUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-datacloud-purchase-usage.md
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

