---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15fe61a4da954c66ba593cd1f645320003d5d1825967a612128520444aef2e30
title: Record Alert Action Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/industries/responses/connect-responses-record-alert-action-info.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-record-alert-action-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ceb678eccc11121fde527849029d2ff4dabb0eae5ecffc91a5ba7e6a7f736d9
products:
  - Financial Services
---

# Record Alert Action Info

Output representation of the information of the record alert action.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actionName`|String|The name of the action performed on a record alert.<br/>Possible values are:<br/><ul><li>`Dismiss`</li><li>`Snooze`</li></ul>|Small, 54.0|54.0|
|`parameters`|String[]|List of parameters specified for the record alert action.|Small, 54.0|54.0|

