---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1baf885932d77c96922e1815b980a7cfd61cc3d9c9f7728e02cf3170d5b3ae7c
title: ExpertEventMgmtSvcSpclzn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-experteventmgmtsvcspclzn.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-experteventmgmtsvcspclzn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c75d9925668098dcc4bc99a4fe52340127bf1a39928e68dc92930b22bfd6d47f
products:
  - Life Sciences
---

# ExpertEventMgmtSvcSpclzn

Each row represents a junction between an expert and a service specialization. This object categorizes experts by linking them to specific services and tier levels, which ensures accurate service selection, compliance, and compensation for experts during event planning. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date on which the expert's specialized service ends.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date on which the expert's specialized service starts.
