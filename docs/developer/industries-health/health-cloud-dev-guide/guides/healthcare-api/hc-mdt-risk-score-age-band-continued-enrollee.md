---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f77ddf1551c38368865dfd70f007259209028bd0612e8b3cee840cae12f47a47
title: RiskScoreAgeBandContinuedEnrollee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-mdt-risk-score-age-band-continued-enrollee.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-mdt-risk-score-age-band-continued-enrollee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c33da0eae628be65268ac84de3e54e1f10477d4eb3f4a5ee2998853d26439469
products:
  - Health
---

# RiskScoreAgeBandContinuedEnrollee

Mapping used to indicate risk score based on age and continued enrollment status.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `query()`, `retrieve()`

## Fields

### AgeBandFrom\_\_c

- **Type**: double
- **Properties**: Filter, Sort
- **Description**: Minimum age in a defined group.

### AgeBandTo\_\_c

- **Type**: double
- **Properties**: Filter, Sort
- **Description**: Maximum age in a defined group.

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

### Community\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Indicates that the patient lives at home.

### Gender\_\_c

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description**: The patient’s gender.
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

### YearSpan\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Calendar year that this metadata applies to.
