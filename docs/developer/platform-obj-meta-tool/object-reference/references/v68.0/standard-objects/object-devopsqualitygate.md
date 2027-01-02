---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aab64111307f74bfd93cb37b1945408fa5dbac3213fd71b093862d0072feff6a
title: DevopsQualityGate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-devopsqualitygate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsqualitygate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da2de8e7e502288a41b8366177086f75c700b8c27b1b25c7584cf093310ad65f
products:
  - Salesforce Platform
---
# DevopsQualityGate

Defines a set of quality requirements that must be satisfied before a deployment or pipeline stage can proceed. It acts as a container for quality gate rules, enabling organizations to enforce testing and quality standards by evaluating test execution results against predefined criteria. Quality gates help ensure that only changes meeting established quality thresholds advance through the DevOps lifecycle.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores additional details, notes, or documentation about the quality gate.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Stores the name of the quality gate.

