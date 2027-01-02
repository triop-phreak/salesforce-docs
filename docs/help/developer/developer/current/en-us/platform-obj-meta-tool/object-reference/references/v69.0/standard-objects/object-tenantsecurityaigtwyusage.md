---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 538b9a05a2096ac35e5e1f674778d30d70cbe0ecc045a5e3351c07b47857eae2
title: TenantSecurityAIGtwyUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecurityaigtwyusage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityaigtwyusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1448ea2909e211d58fb16aa9219c6233e671df071e614b2bc2b1c60e38503b88
products:
  - Salesforce Platform
---
# TenantSecurityAIGtwyUsage

Stores Einstein generative AI gateway usage data.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available for Security Center subscribers. This object is read-only.

## Fields

### Cloud

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Cost cloud ID.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the individual detail record. This field is unique across all tenants.

### Feature

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The AI feature for which the gateway request was made.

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

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of data collected.

### Model

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the model to which the request was sent.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for which data is being collected.

### ObjectName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Name of the Salesforce object is referenced in the prompt.

### Prompt

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The hydrated version of prompt text before data masking is applied. The actual prompt sent to the LLM will mask sensitive data if data masking is enabled.

### PromptTemplateDevName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The ID of the prompt template.

### PromptTemplateVersionNo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The version of the prompt template.

### PromptTokens

- **Type:** int
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The number of tokens used in the prompt.

### Response

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The generated response after unmasking.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant of this AI gateway usage event.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant of this AI gateway usage event.

