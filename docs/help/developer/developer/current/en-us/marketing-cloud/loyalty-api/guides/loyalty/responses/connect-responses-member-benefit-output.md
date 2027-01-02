---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19bf23aaf536a389369c2592e588650228fde7b6d9ca686a06bd61bbea83416e
title: Member Benefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-member-benefit-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-benefit-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d2a774387a79d74d5f91412524c711623562a11c841f4501b4918c0ad8776fd
products:
  - Loyalty Management
---

# Member Benefit

Output representation of an individual benefit available for a member.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`benefitId`|String|The ID of the benefit available for the member.|Small, 51.0|51.0|
|`benefitName`|String|The name of the benefit available for the member.|Small, 51.0|51.0|
|`benefitTypeId`|String|The ID of the associated benefit type record.|Small, 51.0|51.0|
|`benefitTypeName`|String|The name of the associated benefit type.|Small, 51.0|51.0|
|`createdRecordId`|String|The ID of the record created during benefit assignment.|Small, 51.0|51.0|
|`createdRecordName`|String|The display name of the record created during benefit assignment.|Small, 51.0|51.0|
|`description`|String|The description of the benefit available to a loyalty program member.|Small, 58.0|58.0|
|`endDate`|String|The date the benefit expires.|Small, 51.0|51.0|
|`isActive`|Boolean|Indicates whether the benefit is active (`true`) or not (`false`).|Small, 51.0|51.0|
|`startDate`|String|The date from when the benefit applies to a member.|Small, 51.0|51.0|

