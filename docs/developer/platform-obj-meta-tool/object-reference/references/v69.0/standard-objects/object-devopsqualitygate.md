---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8452e4cbc365b8318fafbede0a2ddfb05f5aa5db4b597ff5c9662f3d8443588b
title: DevopsQualityGate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopsqualitygate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsqualitygate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e1920e60e6d8cd95ea32786e2976b5ee71d8df7370f19b684708c801428c61c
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

