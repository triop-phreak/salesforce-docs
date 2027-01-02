---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 072371a1e8406d5923d524b2237e26d84dc583635216b74acd8ae884e53b6f07
title: AnalyticsLicensedAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-analyticslicensedasset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticslicensedasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abdfcdfadbd4c35959315ae6cf4626f62ed5095f112a1d67e2d3e31baa703dbf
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

