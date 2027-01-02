---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2595de20c5eb55e8bc44d16ed732abce2d48304de064c93121dfbf83151522e
title: OpportunityInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-opportunityinsight.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityinsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5480f3308136fcd1f1904fc8d59a400fded96fad1d8f314e7430b9c3b485cf30
products:
  - Salesforce Platform
---
# OpportunityInsight

Represents an individual insight (deal prediction, follow-up reminder, or key moment) related to an opportunity record.

## Version

Introduced in API version 41.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `query()`, `retrieve()`

## Special Access Rules
- To see an insight related to a specific opportunity, users need a Sales Cloud Einstein license and access to the opportunity record. As of the Spring ’20 release, Pardot and Sales Engagement users no longer have access to this object.

## Fields

### Activity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ActualHeardWithinDays

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of days it has been since a prospect has responded for insights of type `Prospect has not responded` and `No communication`.

### CloseDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The close date of the related opportunity for insights of type `Opportunity is overdue` and `Opportunity is unlikely to close in time`.

### CompetitorName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** This field has been deprecated as of API version 45.0.

### ContactName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** This field is not in use as of API version 46.0.

### ContactTitle

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** This field is not in use as of API version 46.0.

### ExpectedHeardWithinDays

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The expected number of days it takes to hear back from a prospect for insights of type `Prospect has not responded` and `No communication`.

### LastHeard

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date when the related prospect was last heard from for insights of type `Prospect has not responded`.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Einstein Opportunity Insight.

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related opportunity record.
- **Relationship name:** Opportunity
- **Relationship type:** masterdetail
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### Rationale

- **Type:** string
- **Properties:** Filter, Group, Nillable
- **Description:** The explanation for an insight, providing more background information and details that are specific to the org.

### Reason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The reason why a specific insight type is appearing. Relevant to the following insights:

- Opportunity is unlikely to close in time
- Opportunity slowing
- Opportunity boosting
- Time-consuming opportunity

### Score

- **Type:** double
- **Properties:** Create, Filter, Sort, Update

### TaskDue

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date that a task associated with the related opportunity record is due.

### Title

- **Type:** string
- **Properties:** Filter, Group, Nillable
- **Description:** The title of the insight.

### TrendType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The trend type of the insight. Possible values include:

- Negative
- Positive
- Informational

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of insight. Possible values include:

- Opportunity is unlikely to close in time
- Prospect has not responded
- Opportunity slowing
- Opportunity boosting
- Time-consuming opportunity
- No communication
- Re-engaged opportunity
- Opportunity has an overdue task
- Opportunity is overdue
- Opportunity has no open activity
- Unusual opportunity amount

## Usage

This object is read-only and isn’t supported in workflows, triggers, or process builder.

