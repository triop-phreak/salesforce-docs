---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01763146771c66acb230b27944e1cf50cfa8df535363e80ae1dd64f20d2177cf
title: OpportunityCompetitor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-opportunitycompetitor.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitycompetitor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95c5aab7f3f9bf2049fd945107ccc32bfdad94f9db8c394be184013418e91277
products:
  - Salesforce Platform
---
# OpportunityCompetitor

Represents a competitor on an Opportunity.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CompetitorName

- **Type:** combobox
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Name of the competitor.

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the associated Opportunity.

This is a relationship field.
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### Strengths

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Description of the competitor’s strengths. Limit: 1,000 characters.

### Weaknesses

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Description of the competitor’s weaknesses. Limit: 1,000 characters.

## Usage

Use this object to manage competitors on an Opportunity, associating multiple competitors on a opportunity and specifying the strengths and weaknesses of each competitor.

