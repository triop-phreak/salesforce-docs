---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f043ca5fd99c1027a66495e709b7c66cf53eca764b89d3908be7c146e82f33e2
title: Record Alert Action Parameter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/requests/connect-requests-record-alert-action-parameter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-record-alert-action-parameter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc91bc8e15c3a5a3a6e187b2c3a0d6f679e4f53f9a10525343a78b2b9c47b78e
products:
  - Industry Solutions
---

# Record Alert Action Parameter Input

Input representation of the record alert action parameters.

## Root XML tag

`RecordAlertActionInput`

## JSON Example



```nolang
{
   "actionParameters": [ {
      "name": "effectiveDate",
      "value": "2021-12-11T02:16:35.477Z"
   } ]
}
```

## Properties

| Name    | Type   | Description                                                                                   | Required or Optional | Available Version |
| ------- | ------ | --------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `name`  | String | The parameter name. <br>Note: You can specify `effectiveDate` when the action type is snooze. | Optional             | 54.0              |
| `value` | String | The parameter value.                                                                          | Optional             | 54.0              |
