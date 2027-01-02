---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6b0088e0a21717764ffb2a17beeed1215a0748f1c03ee5151933c0c90fef1a5
title: ApexOrgWideCoverage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-apexorgwidecoverage.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexorgwidecoverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be304a8cf0d8e2f745c115d5c9040b43e32d1c69505d2dc7b9ebe83a51aad970
products:
  - Salesforce Platform
---
# ApexOrgWideCoverage

Represents code coverage test results for an entire organization.

## Version

Introduced in API version 29.0.

## Supported SOAP API Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `Query`

## Special Access Rules
- In API version 49.0 and later, users must have the View Setup and Configuration permission to access this object.

## Fields

### PercentCovered

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The percentage of the code in the organization that is covered by tests.

