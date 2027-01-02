---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ab4d903f70460762d2d4d0ec29ad98ea1e5f80c91c7be7dec823266edf61460
title: OpportunityHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-opportunityhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a47d6755c4ed9dd47cf78c761d1e98cd03ad7aff6c5a3da0548af01e9d0f0f9
products:
  - Salesforce Platform
---
# OpportunityHistory

Represents the stage history of an opportunity.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Amount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Estimated total sale amount.

### CloseDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Date when the opportunity is expected to close.

### ExpectedRevenue

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Calculated revenue based on the `Amount` and `Probability` fields.

### ForecastCategory

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Category that determines the column in which an opportunity is totaled in a forecast. Label is **To ForecastCategory**.
- **Possible values:**
  - **BestCase** — BestCase
  - **Closed** — Closed
  - **Forecast** — Forecast
  - **MostLikely** — MostLikely
  - **Omitted** — Omitted
  - **Pipeline** — Pipeline

### OpportunityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the associated Opportunity.

This is a relationship field.
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### PrevAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 50.0
- **Description:** The value in the opportunity’s Amount field before the update of the opportunity. In OpportunityHistory records created before Winter ’21, the value is null.Available in API version 50.0 and later.

### PrevCloseDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 50.0
- **Description:** The value in the opportunity’s Close Date field before the update of the opportunity. In OpportunityHistory records created before Winter ’21, the value is null.Available in API version 50.0 and later.

### Probability

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** Percentage of estimated confidence in closing the opportunity.

### StageName

- **Type:** picklist
- **Properties:** Filter, Group, Sort
- **Description:** Name of the current stage of the opportunity (for example, Prospect or Proposal).

## Usage

This object represents the history of a change to the `Amount`, `Probability`, `Stage`, or `Close Date` fields of an Opportunity. The OpportunityFieldHistory object represents the history of a change to any of the fields of an Opportunity. To obtain information about how a particular opportunity is progressing, query the OpportunityHistory records associated with a given Opportunity. Please note that if an opportunity's `Amount`, `Probability`, `Stage`, or `Close Date` fields have not changed, nothing will be returned in the OpportunityHistory objects. In this case, query the OpportunityFieldHistory records associated with a given Opportunity to get more information about changes to the opportunity.

This object is read-only. The system generates a new record whenever a user or client application changes the value of any of the above fields; the then-current values of all of these major fields are saved in the newly-generated object.

This object respects field-level security on the parent object.

**note:** The record is automatically deleted if its parent Opportunity is deleted.

