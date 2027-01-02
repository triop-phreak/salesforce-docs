---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 612fd0c85d901c035874ebb51485a6cf05c5f4650d7a3c7cbaac492481f3458c
title: downloadLogs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-downloadlogs.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-downloadlogs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e00d44c843cbe0d4a4bf261f2699d736362659868f4996c617a30f5a2eeac9d
products:
  - Service Cloud
---

# downloadLogs

Trigger a browser download that saves an array of log messages as a file.

## Signature

`downloadLogs(logs) → void`

## Parameters

| Field | Type     | Description                                                        | Required |
| ----- | -------- | ------------------------------------------------------------------ | -------- |
| logs  | String[] | Array of log messages that will be written to a downloadable file. | Yes      |
