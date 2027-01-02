---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 331dd0158fdbd0f5c87b8688340bd057bc7db2d6a5324d64c891282a73521576
title: Loyalty Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-loyalty-process-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-process-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42abc983805a327fddfa98a99d7921c9c542c859230cbe251784055611850091
products:
  - Loyalty Management
---

# Loyalty Process

Output representation of the loyalty process response.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|The message that provides details of the error in executing the loyalty process request.|Small, 56.0|56.0|
|`outputParameters`|Map\<String, Object>|The parameters returned after the execution of a loyalty process.|Small, 56.0|56.0|
|`simulationDetails`|Map\<String, Object>|Specifies the simulation execution type details including detailed steps on how the process is executed.|Small, 56.0|56.0|
|`status`|Boolean|Indicates whether the request succeeded (`true`) or failed (`false`).|Small, 56.0|56.0|

**Note:** This property is for future use.

