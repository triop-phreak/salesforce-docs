---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6aa8f0a666e70c2b04e0f535a15e2fcc7b204f3a4ce64b9bdc760a81504e279a
title: downloadLogs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-downloadlogs.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-downloadlogs.html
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
