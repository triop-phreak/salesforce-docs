---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bdd8dd841340dbd2939c64c897d2d2effbe84310db86264419a02552e433cbf
title: RiskScoreMedicaidInteractions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-mdt-risk-score-medicaid-interaction.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-mdt-risk-score-medicaid-interaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc4af70cb1712570b8a225213eb450e8883d0bb452b68491d4ac9002de850d15
products:
  - Health
---

# RiskScoreMedicaidInteractions

Maps risk scores to Medicaid and originally disabled interactions.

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
- **Description**: Indicates that the patient lives at home, is a partial-benefit member covered by both Medicare and Medicaid, and is enrolled in Medicare because of age.

### CommunityPBDualDisabled\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives at home, is a partial-benefit member covered by both Medicare and Medicaid, and is enrolled in Medicare because of disability.

### Disabled\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Patient is disabled.

### Gender\_\_c

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The patient's gender.
- **Possible values**:

  - `Decline to Specify`
  - `Female`
  - `Male`

### Institutional\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives in an institution, such as a skilled nursing facility.

### IsActive\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether this record is active.

### Medicaid\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Is eligible for Medicaid.

### OriginallyDisabled\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Original reason for Medicare entitlement.
- **Possible values**:

  - `Age`
  - `disabled`

### YearSpan\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Calendar year that this metadata applies to.
