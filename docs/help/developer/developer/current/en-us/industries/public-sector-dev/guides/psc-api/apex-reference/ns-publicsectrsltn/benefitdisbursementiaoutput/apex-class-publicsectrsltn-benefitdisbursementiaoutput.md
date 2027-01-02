---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a7c0755ac4127ce713058df93d92a89f29d93df748385d85c723eac5e110ced
title: BenefitDisbursementIAOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/benefitdisbursementiaoutput/apex-class-publicsectrsltn-benefitdisbursementiaoutput.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-class-publicsectrsltn-benefitdisbursementiaoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a55d2e132795398bc6fa0c7ebf3045a7218d3969f871390345f752ebb24a4735
products:
  - Public Sector
---

# BenefitDisbursementIAOutput Class

This class contains details about the disbursement for the eligible benefit assignment that is created or is to be previewed.

## Namespace

[PublicSectrSltn](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-namespace-publicsectrsltn.md)

## Usage

The CreateBenefitDisbursement action returns the `BenefitDisbursementIAOutput` class, an Apex output type that contains nested arrays . This output representation contains an array of the `BenefitDisbursementDetail` fields. An array of `BenefitDisbursementAdjDetail` is contained in `BenefitDisbursementDetail`.


- **[BenefitDisbursementIAOutput Properties](#benefitdisbursementiaoutput-properties)**

## BenefitDisbursementIAOutput Properties

`BenefitDisbursementIAOutput` has these properties.

- **[benefitAssignmentId](#benefitassignmentid)**

  The ID of the eligible benefit assignment that is specified in the CreateBenefitDisbursement action.

- **[benefitDisbursements](#benefitdisbursements)**

  The details of the benefit disbursement for the specified benefit assignment.

- **[isPreviewMode](#ispreviewmode)**

  Indicates whether preview disbursement details are available (`true`) or whether disbursement records are created (`false`), as specified in the CreateBenefitDisbursement action.

### `benefitAssignmentId`

The ID of the eligible benefit assignment that is specified in the CreateBenefitDisbursement action.

#### Signature

`public String benefitAssignmentId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `benefitDisbursements`

The details of the benefit disbursement for the specified benefit assignment.

#### Signature

`public List<publicsectrsltn.BenefitDisbursementDetail> benefitDisbursements {get; set;}`


#### Property Value

Type: List\<[publicsectrsltn.BenefitDisbursementDetail](https://developer.salesforce.com/docs/industries/public-sector-dev/benefitdisbursementdetail/apex-class-publicsectrsltn-benefitdisbursementdetail.md#benefitdisbursementdetail-class)>

### `isPreviewMode`

Indicates whether preview disbursement details are available (`true`) or whether disbursement records are created (`false`), as specified in the CreateBenefitDisbursement action.

#### Signature

`public Boolean isPreviewMode {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)
