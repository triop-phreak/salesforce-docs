---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88d712edae31488eb5759b0578a65a0d3236c4079cb4521925c5c12a9c8b04ef
title: SalesforceLoginAsEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salesforceloginaseventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesforceloginaseventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7177f9643f45e61d8d18ed74a5cba16555f898889c24f27e3c67fa41e1e7d288
products:
  - Salesforce Platform
---
# SalesforceLoginAsEventLog

Salesforce LoginAs Event provides details about the Salesforce User's login into Customer Org as Customer's authorized user.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### ActualUserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The actual user's identifier.

### CaseIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Salesforce case ID.

### IpAddress

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** IP address of the browser.

### OperationType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of operation. For example, login or logout.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

For example: `20130715233322.670`.

