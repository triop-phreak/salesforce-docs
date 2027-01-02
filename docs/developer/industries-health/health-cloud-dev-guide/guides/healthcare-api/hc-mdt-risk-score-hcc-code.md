---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a29f911eb748520a2bc59bcfb9bbec71b68f8d68689e2600f663ded2a1dce16
title: RiskScoreHCCCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-mdt-risk-score-hcc-code.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-mdt-risk-score-hcc-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de2579ef895fe931cff970b9b97f44d275d3966ca290ab00ebb193310f34aaef
products:
  - Health
---

# RiskScoreHCCCode

Maps risk score to HCC codes.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `query()`, `retrieve()`

## Fields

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

### CommunityPBDualDisabled\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives at home, is a partial-benefit member covered by both Medicare and Medicaid, and is enrolled in Medicare because of disability.

### ConditionCategory\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Indicates the medical condition category that the HCC belongs to.

### Description\_\_c

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Description of the medical condition category.

### HCCCode\_\_c

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The HCC code related to the condition.

### Institutional\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives in an institution, such as a skilled nursing facility.

### IsActive\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether this record is active.

### OverriddenHCCCodes\_\_c

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Indicates which HHC codes are overridden by the value in HCCCode\_\_c.

### YearSpan\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Calendar year that this metadata applies to.
