---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27e7b6eab2b2ee9f1b3afa27fa6499635c1965f23c700c98ba9062b4d33bc2be
title: logMessageToVendor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-logmessagetovendor.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-logmessagetovendor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61f24683425cbe4b91c32e269bf36824a0ff7ba491ec8feec6544ce030e97e40
products:
  - Service Cloud
---

# logMessageToVendor

Send a log message and optional payload to the vendor connector's logging facility.

## Signature

`logMessageToVendor(logLevel, message, payload) → void`

## Parameters

| Field    | Type   | Description                                                    |
| -------- | ------ | -------------------------------------------------------------- |
| logLevel | String | Logging level (INFO, WARN, ERROR).                             |
| message  | String | The message to log.                                            |
| payload  | Object | Optional structured payload to accompany the log. Required: No |
