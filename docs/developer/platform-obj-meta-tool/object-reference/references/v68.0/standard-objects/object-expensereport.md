---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3f76c3563b65ba0e04d902a653f256a91d55a0e396cd56744521e07d34ce086
title: ExpenseReport
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-expensereport.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expensereport.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c907032f22926723e1b4b7ff5c20de9698384813395d9ed3ed9fbe6e863ba40c
products:
  - Salesforce Platform
---
# ExpenseReport

Represents a report that summarizes expenses.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description for the expense report.

### ExpenseReportNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the expense report.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A title that identifies the expense report.

### TotalExpenseAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum of all expense entries in the report.

This is a calculated field.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ExpenseReportFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ExpenseReportHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ExpenseReportShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

