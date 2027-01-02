---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8c2b40dd96812f8bad661ffe6e05fac82ad7274d986e186bf4f36682fc12454
title: Financial Goals Create Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-financial-goals-create-result.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-financial-goals-create-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51588cb030392ef72e48c470d4642b800fcb1b8aba4b9ddd0c19557b98190837
products:
  - Financial Services
---

# Financial Goals Create Result

Created financial goals and goal members.

If creation is successful:

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`financialGoalId`|String|ID of the financial goal.|Small, 59.0|59.0|
|`financial​GoalParties`|String[]|List of member IDs.|Small, 59.0|59.0|
|`isSuccess`|Boolean|Value is `true.`.|Small, 59.0|59.0|

If creation is unsuccessful:

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|String|Error message if the financial goal wasn't created successfully.|Small, 59.0|59.0|
|`isSuccess`|Boolean|Value is `false`.|Small, 59.0|59.0|

