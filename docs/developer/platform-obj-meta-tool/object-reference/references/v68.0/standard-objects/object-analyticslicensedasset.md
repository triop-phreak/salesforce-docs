---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da2121db9032b95c1dc31acf066009fdf29c281225af464f0b41a7e678ca8d92
title: AnalyticsLicensedAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-analyticslicensedasset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticslicensedasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5de398a228f98852a2b09cfef54dab7e55633b4e49c35aa1123b478f11192fd4
products:
  - Salesforce Platform
---
# AnalyticsLicensedAsset

Represents a licensed Analytics asset.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ConsumerNamespace

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The consumer namespace for the asset.
- **Possible values:**
  - **Industries** — Industries

### LicenseType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The license type for the asset. The default value is `EinsteinAnalytics`.
- **Possible values:**
  - **Aqs** — Aqs
  - **Cdp** — Cdp
  - **DataPipelineQuery** — DataPipelineQuery
  - **EinsteinAnalytics** — EinsteinAnalytics
  - **MulesoftDataPath** — MulesoftDataPath
  - **Sonic** — Sonic

### LicensedAssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** LicensedAsset
- **Relationship type:** polymorphic
- **Refers to:** DataPrepRecipe, Dataflow, EdgeMart, ExecutionPlan

