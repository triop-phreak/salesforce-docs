---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 980a9ced7cc0a9db0d5b784a255c4de7495c62ea82538eb4727ff55a895dbded
title: MobileSecurityUserMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-mobilesecurityusermetric.md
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

