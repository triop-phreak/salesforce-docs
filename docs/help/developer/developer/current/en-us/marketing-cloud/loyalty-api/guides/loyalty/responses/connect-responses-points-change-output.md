---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac24efad548d97250c832302dc8ef329598189e498d3a3570d123f8333811952
title: Points Change
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-points-change-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-points-change-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9466efd9d48e894f809d3441c6cd22b5ab8959c846acfb86e7baed0faeaff8fb
products:
  - Loyalty Management
---

# Points Change

Output representation of the points debited from or credited to the member's points balance by the transaction journal.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`changeInPoints`|Double|Specifies the number of points that have been debited from or credited to the member by the transaction journal.|Small, 58.0|58.0|
|`loyaltyMemberCurrency`|String|Name of the loyalty member currency for which the transaction journal has debited or credited points.|Small, 58.0|58.0|

