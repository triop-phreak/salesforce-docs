---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fbd1e5a8ad1ade2a9450fb70616feae1a65484070284c8782bd0497d81a0018
title: RiskScoreDiseaseInteraction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-mdt-risk-score-interaction.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-mdt-risk-score-interaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0da2f92569cc06293515b7c8cc2ad67e64580ce103c469d9ee9ab7350b1d6e25
products:
  - Health
---

# RiskScoreDiseaseInteraction

Maps risk scores to disease interactions.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `query()`, `retrieve()`

## Fields

### ApplyIfDisabled\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates a disabled-disease interaction instead of a disease-disease interaction.

### Community\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives at home.

### CommunityFBDualAged\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives at home, is a full-benefit member covered by both Medicare and Medicaid, and is enrolled in Medicare because of age.

### CommunityFBDualDisabled\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives at home, is a full-benefit member covered by both Medicare and Medicaid, and is enrolled in Medicare because of disability.

### CommunityNonDualAged\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives at home, is covered by Medicare, and is enrolled in Medicare because of age.

### CommunityNonDualDisabled\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives at home, is covered by Medicare, and is enrolled in Medicare because of disability.

### CommunityPBDualAged\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives at home, is a partial-benefit member covered by both Medicare and Medicaid, and is enrolled in Medicare because of age.

### CommunityPBDualDisabled\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives at home, is a partial-benefit member covered by both Medicare and Medicaid, and is enrolled in Medicare because of disability.

### HasConditions\_\_c

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Indicates that there are conditions or HCC codes that interact with either the disabled status or a part of the disease-disease interaction.

### Institutional\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives in an institution, such as a skilled nursing facility.

### InteractingConditions\_\_c

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Indicates conditions that interact with the conditions found in HasConditions\_\_c based on disease-disease interactions.

### IsActive\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether this record is active.

### YearSpan\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Calendar year that this metadata applies to.
