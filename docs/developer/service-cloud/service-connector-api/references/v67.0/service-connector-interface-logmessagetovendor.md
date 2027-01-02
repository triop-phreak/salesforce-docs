---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63a233dd9d5d36a738a3d05ea5b3890755ba490a1276eae50b81a4c58adcd60e
title: logMessageToVendor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-logmessagetovendor.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-logmessagetovendor.html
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
