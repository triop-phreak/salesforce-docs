---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccaa3f90401fa1aa0ba6393202b507da4bd56b9b05d559abf5b9ab7f661eaedc
title: AIScoringStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/scoring-framework/setup-objects/tooling-api-objects-aiscoringstep.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-aiscoringstep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ce2d595317852988c210f5de91c699d98d6a7bad6a861c2946d9884c5ff2db0
products:
  - Industry Solutions
---

# AIScoringStep

Represents information about a step associated with an AI scoring model version that’s used by the Scoring Framework for Industries Cloud Einstein. This object is available in API version 57.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`, `update()`

## Supported REST API Methods

`GET, HEAD, PATCH, Query`

## Special Access Rules

To access this object, you must have the AI Accelerator User permission set with Scoring Framework enabled for Industries Cloud Einstein from Salesforce Setup. The Salesforce org must have the CRM Plus license and the product’s CRM license.

## Fields

### AiModelConfigStep

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: ID of the AI model config step that’s related to the AIScoringStep record.

### AiScoringModelDefVersionId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: ID of the AIScoringModelDefVersion record that’s related to the AIScoringStep record.

  This field is a relationship field.

- **Relationship Name**: AiScoringModelDefVersion
- **Relationship Type**: Lookup
- **Refers To**: AIScoringModelDefVersion

### StepDetail

- **Type**: textarea
- **Properties**: Nillable, Update
- **Description**: Scoring step details in JSON format.

### ValidationStatus

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Status of the business validations executed on the details that are captured in the scoring step. Available in API version 58.0 and later.
- **Possible values**:

  - `DRAFT`
  - `FAILED`
  - `PENDING`
  - `SUCCESS`

### ValidationStatusResult

- **Type**: textarea
- **Properties**: Nillable
- **Description**: Result of the business validations executed on the details that are captured in the scoring step. Available in API version 58.0 and later.
