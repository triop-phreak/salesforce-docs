---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9def4956bf157beb28edf9f353ae9c2b9c03b95fa59ab9b2f74c18a07e0cab04
title: BenefitDisbursementDetail Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/benefitdisbursementdetail/apex-class-publicsectrsltn-benefitdisbursementdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-class-publicsectrsltn-benefitdisbursementdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 995cedb64732fe1446c2236f3e02921a8a286bfb8b84239249e156c360e2a4ca
products:
  - Public Sector
---

# BenefitDisbursementDetail Class

This class contains the benefit disbursement details for an eligible benefit assignment.

## Namespace

[PublicSectrSltn](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-namespace-publicsectrsltn.md)

- **[BenefitDisbursementDetail Properties](#benefitdisbursementdetail-properties)**

## BenefitDisbursementDetail Properties

`BenefitDisbursementDetail` has these properties.

- **[adjustmentAmount](#adjustmentamount)**

  The adjustment amount of the benefit disbursement, which is the total of all the adjustment amounts for the benefit disbursement adjustment records.

- **[approvalStatus](#approvalstatus)**

  The approval status of the benefit disbursement that is created or previewed.

- **[benefitDisbursementAdjs](#benefitdisbursementadjs)**

  Lists the benefit disbursement adjustment details.

- **[category](#category)**

  The category of the benefit assignment.

- **[endDate](#enddate)**

  The end date of the benefit disbursement.

- **[entitlementAmount](#entitlementamount)**

  The entitlement amount of the benefit disbursement.

- **[id](#id)**

  The ID of the benefit disbursement record that is created.

- **[payoutAmount](#payoutamount)**

  The payout amount of the benefit disbursement, which is the total of the entitlement and adjustment amounts.

- **[recipientId](#recipientid)**

  The ID of the recipient of the benefit disbursement.

- **[startDate](#startdate)**

  The start date of the benefit disbursement.

### `adjustmentAmount`

The adjustment amount of the benefit disbursement, which is the total of all the adjustment amounts for the benefit disbursement adjustment records.

#### Signature

`public Double adjustmentAmount {get; set;}`


#### Property Value

Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)

### `approvalStatus`

The approval status of the benefit disbursement that is created or previewed.

The default values are:

- `Approved`
- `In Review`
- `Not Applicable`
- `Pending`
- `Rejected`

Salesforce administrators can define these values.

#### Signature

`public String approvalStatus {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `benefitDisbursementAdjs`

Lists the benefit disbursement adjustment details.

#### Signature

`public List<publicsectrsltn.BenefitDisbursementAdjDetail> benefitDisbursementAdjs {get; set;}`


#### Property Value

Type: List\<[publicsectrsltn.BenefitDisbursementAdjDetail](https://developer.salesforce.com/docs/industries/public-sector-dev/benefitdisbursementadjdetail/apex-class-publicsectrsltn-benefitdisbursementadjdetail.md#benefitdisbursementadjdetail-class)>

### `category`

The category of the benefit assignment.

#### Signature

`public String category {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `endDate`

The end date of the benefit disbursement.

#### Signature

`public Datetime endDate {get; set;}`


#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_datetime.htm)

### `entitlementAmount`

The entitlement amount of the benefit disbursement.

#### Signature

`public Double entitlementAmount {get; set;}`


#### Property Value

Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)

### `id`

The ID of the benefit disbursement record that is created.

If the `isPreviewMode` parameter is set to `true`, the value of this field is null.

#### Signature

`public String id {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `payoutAmount`

The payout amount of the benefit disbursement, which is the total of the entitlement and adjustment amounts.

#### Signature

`public Double payoutAmount {get; set;}`


#### Property Value

Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)

### `recipientId`

The ID of the recipient of the benefit disbursement.

#### Signature

`public String recipientId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `startDate`

The start date of the benefit disbursement.

#### Signature

`public Datetime startDate {get; set;}`


#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_datetime.htm)
