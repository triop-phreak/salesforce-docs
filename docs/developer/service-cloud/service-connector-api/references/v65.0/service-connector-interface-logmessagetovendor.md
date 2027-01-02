---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3658397af69893fa8afa2d060677600a5919a87cf413233fa308cc90d4c88505
title: logMessageToVendor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-logmessagetovendor.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-logmessagetovendor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e3f340ca9f63d875c6d8cdbcaa39401ae35390eca7198c5b92540b98aa15b6d
products:
  - Service Cloud
---

# logMessageToVendor

Send a log message and optional payload to the vendor connector's logging facility.

## Signature

`logMessageToVendor(logLevel, message, payload) → void`

## Parameters

| Field    | Type   | Description                                       | Required |
| -------- | ------ | ------------------------------------------------- | -------- |
| logLevel | String | Logging level (INFO, WARN, ERROR).                | Yes      |
| message  | String | The message to log.                               | Yes      |
| payload  | Object | Optional structured payload to accompany the log. | No       |
