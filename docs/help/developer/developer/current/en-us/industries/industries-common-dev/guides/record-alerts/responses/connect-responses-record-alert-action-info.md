---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cebc016fcd38b3d15f06bd306efefac3a9aee8f4c7eabcbfe3618b4ff9af014
title: Record Alert Action Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/responses/connect-responses-record-alert-action-info.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-alert-action-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8979b3ce83655f9a298f1eabee6f91cbc9e9b9518b176f838381bc900926d0a7
products:
  - Industry Solutions
---

# Record Alert Action Info

Output representation of the information of the record alert action.

| Property Name | Type     | Description                                                                                                                 | Filter Group and Version | Available Version |
| ------------- | -------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `actionName`  | String   | The name of the action performed on a record alert.<br>Possible values are:<br><ul><li>`Dismiss`</li><li>`Snooze`</li></ul> | Small, 54.0              | 54.0              |
| `parameters`  | String[] | List of parameters specified for the record alert action.                                                                   | Small, 54.0              | 54.0              |
