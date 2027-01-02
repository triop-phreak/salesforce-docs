---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dbdd81587ac6ec92d5732baa4616d64677280109d20155c980356ebf70fde14
title: ConnectApi.RecordAlertActionInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/output-classes/apex-connectapi-output-record-alert-action-info.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-record-alert-action-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25415f0d4f165466dc5e93332304f35199eba4befff12afb1b6b2570c740c386
products:
  - Industry Solutions
---

# ConnectApi.RecordAlertActionInfo

Representation of the information of the record alert action.

| Property Name | Type                                                                                                                                                                                                                                                                                  | Description                                                                                                                 | Available Version |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `actionName`  | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                                                          | The name of the action performed on a record alert.<br>Possible values are:<br><ul><li>`Dismiss`</li><li>`Snooze`</li></ul> | 54.0              |
| `parameters`  | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)> | List of parameters specified for the record alert action.                                                                   | 54.0              |
