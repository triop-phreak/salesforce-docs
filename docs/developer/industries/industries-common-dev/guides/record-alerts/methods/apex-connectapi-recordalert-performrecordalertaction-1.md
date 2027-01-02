---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b686b3973f68d7c4832d4edf77513bbb00808dc0f6582629d8a73add2d19d84b
title: performRecordAlertAction(alertId, actionParameters)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/methods/apex-connectapi-recordalert-performrecordalertaction-1.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-recordalert-performrecordalertaction-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c9b946eb2cabcefc2b7619612a2465501427383db73f0cb1862d6d1d8170ca5
products:
  - Industry Solutions
---

# `performRecordAlertAction(alertId, actionParameters)`

Snooze internal record alerts for a specified time period or dismiss them.

## API Version

53.0

## Requires Chatter

No

## Signature

`public static ConnectApi.RecordAlertRepresentation performRecordAlertAction(String alertId, ConnectApi.RecordAlertActionInputRepresentation actionParameters)`


## Parameters

- _alertId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    The record alert ID on which you want to perform an action.

- _actionParameters_

  - : Type: [`ConnectApi.RecordAlertActionInput`](https://developer.salesforce.com/docs/industries/industries-common-dev/input-classes/apex-connectapi-input-record-alert-action.md)

    The parameter specified for the record alert action.

## Return Value

Type: [`ConnectApi.RecordAlert`](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-record-alert.md)

