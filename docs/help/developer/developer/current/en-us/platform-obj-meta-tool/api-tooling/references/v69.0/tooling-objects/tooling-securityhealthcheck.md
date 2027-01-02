---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06cebe5687229aedf458b24e80302acba41bec3710a7c917c1f9c30004bd34bb
title: SecurityHealthCheck
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-securityhealthcheck.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-securityhealthcheck.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9af88063e29dd4de7ce70b0a054cb25c75f41b707aa6504131a20f031bb94a5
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

