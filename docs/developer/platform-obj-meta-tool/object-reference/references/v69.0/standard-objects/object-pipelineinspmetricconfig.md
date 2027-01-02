---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c14d61a947694222837c24af50d9a14876fab8334b0b00fec51dffde6d9978c
title: PipelineInspMetricConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-pipelineinspmetricconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pipelineinspmetricconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb7db9ee65f36f5a59cb1a5cf0ca270696ebaf282ae2f4e43a428edd06dd600e
products:
  - Salesforce Platform
---
# PipelineInspMetricConfig

Represents the configuration of a forecast category metric that appears in the Pipeline Inspection view.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Read only. The unique name of a Pipeline Inspection metric configuration in the API.

### IsCumulative

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Read only. Whether the metric is cumulative.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Read only. The language of the Pipeline Inspection metric.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Customized label of the Pipeline Inspection metric. Limit: 50 characters.

### Metric

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The Pipeline Inspection metric.
- **Possible values:**
  - **BestCase** — BestCase
  - **ClosedLost** — ClosedLost
  - **ClosedWon** — ClosedWon
  - **Commit** — Commit
  - **MostLikely** — MostLikely
  - **OpenPipeline** — OpenPipeline
  - **TotalPipeline** — TotalPipeline

