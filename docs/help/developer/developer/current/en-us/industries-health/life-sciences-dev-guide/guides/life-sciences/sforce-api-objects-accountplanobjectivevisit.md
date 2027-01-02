---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54bff3eb24d9847c7aadd2033d77d44c79a39947224b2415844064cee23d534b
title: AccountPlanObjectiveVisit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-accountplanobjectivevisit.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-accountplanobjectivevisit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebe5be548ec5edaac6a1569edcfd3401d601e38ea992b0ea2c7d5c1e4657cd46
products:
  - Life Sciences
---

# AccountPlanObjectiveVisit

Represents a connection between a customer visit and a specific objective in that account's strategic plan, so teams can confirm which long-term goals a given interaction addresses. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountPlanObjectiveId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Identifies the account plan objective addressed or considered during the visit.

  This field is a relationship field.

- **Relationship Name**: AccountPlanObjective
- **Relationship Type**: Master-detail
- **Refers To**: AccountPlanObjective (the master object)

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Captures free-form notes on observations, discussions, or actions related to the account plan objective's progress or completion during the visit.

### VisitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies the visit during which the account plan objective was addressed or considered.

  This field is a relationship field.

- **Relationship Name**: Visit
- **Refers To**: Visit
