---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f49e227c55ea5514595a5e74ec5824ab077f2e6a82d63f4fc9f7010ca069bc41
title: ProblemIncident
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-problemincident.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problemincident.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ef31ae7d7d41329fc16c65e980a4d9a4466870d9c6fcf52ecda7910804f92fc
products:
  - Salesforce Platform
---
# ProblemIncident

Represents a junction object that relates a Problem to an Incident.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### IssueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A polymorphic relationship field that represents a related Problem or Incident.

This field is a polymorphic relationship field.
- **Relationship name:** Issue
- **Relationship type:** polymorphic
- **Refers to:** [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated ID of the incident that's related to the problem.

### RelatedEntityType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The object type of the related entity.
- **Possible values:**
  - **Incident** — Incident
  - **Problem** — Problem

### RelatedIssueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A polymorphic relationship field that represents a related Problem or Incident.

This field is a polymorphic relationship field.
- **Relationship name:** RelatedIssue
- **Relationship type:** polymorphic
- **Refers to:** [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html)

### RelationshipType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Shows how the Problem and Incident records relate to each other.

The default value is `Caused By`.
- **Possible values:**
  - **Caused By** — Caused By (default)
  - **Similar** — Similar
- **Default value:** Caused By

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProblemIncidentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ProblemIncidentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ProblemIncidentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

