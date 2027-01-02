---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db522582a0e502aac99bd4c9556b484f7b4ff48b4b8cd204df755374319d66be
title: Scorecard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-scorecard.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scorecard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b7147b26b4543acfcdb10a9f494f8a1935e56a83b8aedef1218f2d381b32256
products:
  - Salesforce Platform
---
# Scorecard

Use scorecards to measure partner performance and establish benchmarks for channel programs within Experience Cloud. Display any report summary results that your channel account manager or executive team wants to see.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the scorecard.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the scorecard visible to end users.

### TargetEntity

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

## Usage

The Scorecard object is used in tandem with the ScorecardMetric and ScorecardAssociation objects.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ScorecardOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ScorecardShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

