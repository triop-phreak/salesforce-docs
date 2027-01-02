---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fa1dbbdec7f40d78515159c16068ef814b36fa0808a3c4218de97bfa42e2925
title: ConnectApi.RecordAlertActionInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/industries/output-classes/apex-connectapi-output-record-alert-action-info.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-output-record-alert-action-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41d27dd745a45ba2c810b2bd09117ffa52aeddea20fdaad37dbc8babefcf3890
products:
  - Financial Services
---

# ConnectApi.RecordAlertActionInfo

Representation of the information of the record alert action.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actionName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|The name of the action performed on a record alert.<br/>Possible values are:<br/><ul><li>`Dismiss`</li><li>`Snooze`</li></ul>|54.0|
|`parameters`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)>|List of parameters specified for the record alert action.|54.0|

