---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b99aea6c15ee79a3cb4202516c802716d93a06f3bbe91644b4906e63fec53384
title: FinancialGoalParty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-financialgoalparty.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-financialgoalparty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c7031991b6e866f32963c880dc278b8ba125a756381ea79b43df101cc92cac2
products:
  - Financial Services
---

# FinancialGoalParty

Represents a junction between the financial goal and the person account. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The account to which the financial goal party is associated.

  This field is a relationship field.

- **Relationship Name**: Account
- **Relationship Type**: Lookup
- **Refers To**: Account

### FinancialGoalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The financial goal to which the financial goal party is associated.

  This field is a relationship field.

- **Relationship Name**: FinancialGoal
- **Relationship Type**: Lookup
- **Refers To**: FinancialGoal

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the financial goal party.
