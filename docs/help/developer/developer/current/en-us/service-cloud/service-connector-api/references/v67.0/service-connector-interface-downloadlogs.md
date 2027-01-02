---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6889b23513f46ea6a5f47c1db8c0aa9507bbd7bb33f7d4dd62be7a225ca70f9
title: downloadLogs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-downloadlogs.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-downloadlogs.html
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
