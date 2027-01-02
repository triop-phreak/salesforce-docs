---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1df2fe2643cbfd7a1b2c2570fdfb5790f93e32ed2cf168b932c8ad19fd7fdac8
title: ScorecardMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-scorecardmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scorecardmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b71f7b2a107f857b187b3b83722cb1d051fd40c02d70809df226e3db6bb0871
products:
  - Salesforce Platform
---
# ScorecardMetric

Stores information about a Salesforce report that is run and summarized to get a single value. The stored value is added as a metric to the related Scorecard object.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Groups metrics together. It comes with a predefined set of dropdown list entries and can be extended to address vendor’s needs each category is user-generated and can be localized through translation workbench.

The default value is 'Sales'.
- **Possible values:**
  - **Adoption** — Adoption
  - **Field Enablement** — Field Enablement
  - **Marketing** — Marketing
  - **Sales** — Sales
  - **Support** — Support

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the metric that appears on a scorecard.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric that appears on a scorecard.

### ReportId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the report that is run and summarized to return a single value.

This is a relationship field.
- **Relationship name:** Report
- **Relationship type:** relationship
- **Refers to:** [Report](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-report.html)

### ScorecardId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the scorecard that the metric is related to. Several metrics can be tied to a single scorecard.

This is a relationship field.
- **Relationship name:** Scorecard
- **Relationship type:** masterdetail
- **Refers to:** [Scorecard](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scorecard.html)

