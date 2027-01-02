---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bc2477f4f931b407df883f200567c09228c3c0d12d08ea306337c9885d6d3c6
title: performActionOnExternalAlerts(sourceSystemId, actionParameters)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/methods/apex-connectapi-recordalert-performactiononexternalalerts-1.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-recordalert-performactiononexternalalerts-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd817718d391402798b288eb714f5917b25edcd7920c594e19714bfc5c06986d
products:
  - Industry Solutions
---

# `performActionOnExternalAlerts(sourceSystemId, actionParameters)`

Snooze external record alerts that are from an external source system for a specified time period or dismiss them.

## API Version

54.0

## Requires Chatter

No

## Signature

`public static ConnectApi.RecordAlertRepresentation performActionOnExternalAlerts(String sourceSystemId, ConnectApi.RecordAlertActionInputRepresentation actionParameters)`


## Parameters

- _sourceSystemId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    The ID of the system from which the record was sourced.

- _actionParameters_

  - : Type: [`ConnectApi.RecordAlertActionInput`](https://developer.salesforce.com/docs/industries/industries-common-dev/input-classes/apex-connectapi-input-record-alert-action.md)

    The parameter specified for the record alert action.

## Return Value

Type: [`ConnectApi.RecordAlert`](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-record-alert.md)

