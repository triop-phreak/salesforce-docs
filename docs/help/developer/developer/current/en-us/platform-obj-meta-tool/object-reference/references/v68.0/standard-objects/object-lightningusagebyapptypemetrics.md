---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec1543043f8beee6074e666dbafa265a708bdfda99604ae5589624e84d4fb3b4
title: LightningUsageByAppTypeMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-lightningusagebyapptypemetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lightningusagebyapptypemetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d80962403428de1b5f98796b0dbd8abde93e922ce0a943a8f170c76933b63a84
products:
  - Salesforce Platform
---
# LightningUsageByAppTypeMetrics

Represents number of users on Lightning Experience and Salesforce Mobile.

## Version

Introduced in API version 43.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Not available in sandbox orgs.

## Fields

### AppExperience

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** User’s app (Lightning Experience or Salesforce Mobile).

### MetricsDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** Date user accessed Lightning Experience or Salesforce Mobile.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** UserId for user accessing Lightning Experience or Salesforce Mobile.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

