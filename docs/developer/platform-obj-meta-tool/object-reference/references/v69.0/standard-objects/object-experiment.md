---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6a53119b5e0f483b4048376ed2095d27c69e6643560859496ac61edcdf6b52b
title: Experiment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-experiment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-experiment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2d529e6df4ea650894c10fb090d6162aa532a86f155a5060d4e86a17f6ac0b1
products:
  - Salesforce Platform
---
# Experiment

## Version

Introduced in API version 37.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DynamicParametersV2

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update

### EndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### ExperimentManagerUuid

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ExperimentOrg

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ExperimentSize

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update

### ExperimentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### IsBehaviorFixedPerUser

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### Notes

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### UserSelection

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update

