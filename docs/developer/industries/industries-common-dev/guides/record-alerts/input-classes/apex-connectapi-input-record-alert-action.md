---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d2621ab72a68385c726031dbbbe8e2dc00171f16724aef2a4df5bcd700e9e96
title: ConnectApi.RecordAlertActionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/input-classes/apex-connectapi-input-record-alert-action.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-record-alert-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5aff2d88786e255d7c283fcd8090569f35df73bcc4e4cf6ccfdf76f8dfa70e9
products:
  - Industry Solutions
---

# ConnectApi.RecordAlertActionInput

Representation of the record alert action.

| Property           | Type                                                                                                                                                                                                                                               | Description                                                                                                                                                                                                                                   | Required or Optional | Available Version |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `actionName`       | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                       | The action to perform on a record alert.<br>Possible values are:<br><ul><li>`Dismiss`—The record alert notification doesn’t appear again.</li><li>`Snooze`—The record alert notification reappears after the specified time period.</li></ul> | Required             | 54.0              |
| `actionParameters` | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[`ConnectApi.RecordAlert​​​ActionParameterInput`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-record-alert-action-parameter.md)> | The parameter specified for the record alert action.                                                                                                                                                                                          | Optional             | 54.0              |
