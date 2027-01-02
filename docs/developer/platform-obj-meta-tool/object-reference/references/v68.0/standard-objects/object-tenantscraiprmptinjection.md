---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 786551efd4bc686dd685ed3c30ccdfa11661f0ead756e6170da3290cefe823d8
title: TenantScrAIPrmptInjection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantscraiprmptinjection.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantscraiprmptinjection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4723c0c83ff3123028ac8fb6537c051f0ddda2811d560e717364fc2e84cceeb3
products:
  - Salesforce Platform
---
# TenantScrAIPrmptInjection

Stores generative AI prompt injection data.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available for Security Center subscribers. This object is read-only.

## Fields

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the individual detail record. This field is unique across all tenants.

### InputSource

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The origin of this prompt.

### Language

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Language of the prompt.

### MaskedPrompt

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Masked prompt or input text.

### MaskedResponse

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The generated response from the LLM. If masking is enabled, this may contain placeholder text.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the type of metric that was counted. This field is unique within your organization.

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of data collected.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for which data is being collected.

### PlannerLlm

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The LLM being used by the Planner.

### Prompt

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The hydrated version of prompt text before data masking is applied. The actual prompt sent to the LLM will mask sensitive data if data masking is enabled.

### PromptTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Timestamp when this prompt injection happened.

### PromptTokens

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of tokens used in the prompt.

### Response

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The generated response after unmasking.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant with this triggered Transaction Security Policy event.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant where this triggered Transaction Security Policy happened.

