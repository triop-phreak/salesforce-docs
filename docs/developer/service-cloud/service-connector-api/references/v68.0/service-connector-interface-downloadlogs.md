---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3262a8a3bfc135bb0f73e2681b747f760fa2af6ce57ce7a044a715cd819055a
title: downloadLogs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-downloadlogs.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-downloadlogs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a79f0e5a738dd10e7cad1c427d9136faad02472e6661f6ecbb67b8655064e459
products:
  - Service Cloud
---

# downloadLogs

Trigger a browser download that saves an array of log messages as a file.

## Signature

`downloadLogs(logs) → void`

## Parameters

| Field | Type     | Description                                                        |
| ----- | -------- | ------------------------------------------------------------------ |
| logs  | String[] | Array of log messages that will be written to a downloadable file. |
