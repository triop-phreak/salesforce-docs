---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bc2f6531f0f09d75992bae9c464616e4c57d4e0281ab309487a2a3075aa2778
title: RiskScoreAgeBandNewEnrollee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-mdt-risk-score-age-band-new-enrollee.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-mdt-risk-score-age-band-new-enrollee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 512bf14251cf38eef14d620f9387f77ef2d98f745c48a47a2d7bb4bfe39aa791
products:
  - Health
---

# RiskScoreAgeBandNewEnrollee

Mapping used to indicate risk score based on age and new enrollment status.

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

### CSNP\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Whether the patient is part of a CSNP (Chronic Condition Special Needs Plan).

### Gender\_\_c

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description**: The patient's gender.
- **Possible values**:

  - `Decline to Specify`
  - `Female`
  - `Male`

### IsActive\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether this record is active.

### MedicaidNonOriginallyDisabled\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Patient is a Medicaid patient and the original reason for Medicare entitlement was not due to disability.

### MedicaidOriginallyDisabled\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Patient is a Medicaid patient and the original reason for Medicare entitlement was due to disability.

### NonMedicaidNonOriginallyDisabled\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Patient is not a Medicaid patient and the original reason for Medicare entitlement was not due to disability.

### NonMedicaidOriginallyDisabled\_\_c

- **Type**: double
- **Properties**: Defaulted on create, Filter, Nillable, Sort
- **Description**: Patient is not a Medicaid patient and the original reason for Medicare entitlement was due to disability.

### YearSpan\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Calendar year that this metadata applies to.
