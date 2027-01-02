---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df8cd466f77bcb23ade2b354872570d150925e7779c6a03778fc8b0fc1d6d46e
title: SecurityHealthCheck
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-securityhealthcheck.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-securityhealthcheck.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8815eca8555506844cfca5a53df4b6fa48d6ebbd0846987e4644b16376f72b5a
products:
  - Salesforce Platform
---
# SecurityHealthCheck

Represents your org’s Health Check score. The score indicates how well your org’s security settings comply with Salesforce-recommended values in the baseline standard. Only users with the “View Setup and Configuration” user permission can retrieve data from this object.

## Version

Introduced in API version 37.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Fields

### CustomBaselineId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 39.0
- **Description:** Unique identifier for the field. Identifies which baseline is used to import settings and calculate score.

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field.

### Score

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Health Check score for the org. The score can range from 0 to 100.

## Usage

Use this object to query your org’s Health Check score.

```
SELECT Score FROM SecurityHealthCheck
```

More Health Check information is available by querying the object [SecurityHealthCheckRisks](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-securityhealthcheckrisks.md).

