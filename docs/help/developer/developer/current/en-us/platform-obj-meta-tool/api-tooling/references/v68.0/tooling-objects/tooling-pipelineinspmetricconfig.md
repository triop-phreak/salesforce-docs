---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 478b05e10c823622950bd37d625d241c51a0f3d20f1f9d0c48aeb86d1a859ca8
title: PipelineInspMetricConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-pipelineinspmetricconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-pipelineinspmetricconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f02ba9f6661cfb7def3f40c78e91fc3b2f36fbbc3452999a673f2116e495e928
products:
  - Salesforce Platform
---
# PipelineInspMetricConfig

Represents the configuration of a forecast category metric that appears in the Pipeline Inspection view.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 55.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Read only. The unique name of Pipeline Inspection metric configuration in the API.

### IsCumulative

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Read only. Whether the metric is cumulative.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Read only. The language of the Pipeline Inspection metric.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Customized label of the Pipeline Inspection metric. Limit: 50 characters.

### Metric

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The Pipeline Inspection metric.
- **Possible values:**
  - **TotalPipeline** — Total
  - **ClosedWon** — Closed Won
  - **Commit** — Commit
  - **MostLikely** — Most Likely
  - **BestCase** — Best Case
  - **OpenPipeline** — Open Pipeline
  - **ClosedLost** — Closed Lost

