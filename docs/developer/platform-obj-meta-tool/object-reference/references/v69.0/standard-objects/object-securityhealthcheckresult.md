---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aafa6eaf3a37ad405af8c17b48f7102a7e57098a8efb9ceb1bf4089d048bc32
title: SecurityHealthCheckResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-securityhealthcheckresult.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-securityhealthcheckresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65264e408dbf9aa6d2a38a83c1e3a458db62c7575119f1d7b72cf190ff3c6782
products:
  - Salesforce Platform
---
# SecurityHealthCheckResult

Stores Security Health Check results, including the baseline used and the score calculated.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BaselineApiName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The API name of the baseline used to calculate the Health Check score.

### BaselineName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the baseline.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Health Check result record.

### ProcessedTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The time when the Health Check score was calculated.

### ResultDetails

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The detailed information about the Security Health Check results.

### Score

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The Health Check score for the org. The score can range from 0 to 100.

