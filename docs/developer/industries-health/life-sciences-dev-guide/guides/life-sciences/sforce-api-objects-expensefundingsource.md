---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a07b533f1a111c829eb7becffbc1beb17db38f288f27e0722700ae43cfe4a0f
title: ExpenseFundingSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-expensefundingsource.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-expensefundingsource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0b29358dfc5492aa4ed854e8f164ff6157ce8faa92cc75d58458123962583d9
products:
  - Life Sciences
---

# ExpenseFundingSource

Each row represents an allocation linking a realized expense to a specific funding source, with the actual amount drawn from that source. This structure supports post-event financial reconciliation by showing exactly how final costs were split and consumed across funding sources. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### MngEventId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents a system-populated reference to the Managed Event record. The field is populated only when the parent Expense record is sourced from a managed event.

  This field is a relationship field.

- **Relationship Name**: MngEvent
- **Refers To**: `ManagedEvent`
