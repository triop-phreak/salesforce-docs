---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c1aa88e29a8a8f11c92ae753c09b68e63e2691aa264a42e19c1d90ff2eebdfa
title: MobileSecurityUserMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-mobilesecurityusermetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mobilesecurityusermetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97b934c7257be4162929caee81253ef33011acc0e571f6e36143ecd58278e460
products:
  - Salesforce Platform
---
# MobileSecurityUserMetric

Represents the metrics for users who have Enhanced Mobile Security policies enforced.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Accessing this object requires the Enhanced Mobile App Security add-on subscriptions and the Enforce Enhanced Mobile App Security user permission.

## Fields

### MetricsDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The date the metrics were collected.

### UserCount

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The number of users who have mobile security policies enforced.

## Usage

A user with the Manage Enhanced Mobile App Security permission can run this SOQL query.

```
SELECT MetricsDate, UserCount
FROM MobileSecurityUserMetric
ORDER BY MetricsDate DESC
```

