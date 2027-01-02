---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77d9fb03f3200325d4ce441e41513d81a8f1aced5de2aa3b5c35f354482e4ea9
title: BenefitDisbursementAdjDetail Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/benefitdisbursementadjdetail/apex-class-publicsectrsltn-benefitdisbursementadjdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-class-publicsectrsltn-benefitdisbursementadjdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 611caa9ce256cbec34224d90d4d9d5ba6688d8e067a0f373581e43708b4e4799
products:
  - Public Sector
---

# BenefitDisbursementAdjDetail Class

This class contains the benefit disbursement adjustment details for the eligible benefit assignment.

## Namespace

[PublicSectrSltn](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-namespace-publicsectrsltn.md)

- **[BenefitDisbursementAdjDetail Properties](#benefitdisbursementadjdetail-properties)**

## BenefitDisbursementAdjDetail Properties

`BenefitDisbursementAdjDetail` has these properties.

- **[adjustmentAmount](#adjustmentamount)**

  The adjustment amount of the benefit disbursement adjustment.

- **[adjustmentReason](#adjustmentreason)**

  The reason for the benefit disbursement adjustment.

- **[baaId](#baaid)**

  The ID of the benefit assignment adjustment record that the record is being created for or previewed against.

- **[id](#id)**

  The ID of the benefit disbursement adjustment record that is created.

### `adjustmentAmount`

The adjustment amount of the benefit disbursement adjustment.

#### Signature

`public Double adjustmentAmount {get; set;}`


#### Property Value

Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)

### `adjustmentReason`

The reason for the benefit disbursement adjustment.

#### Signature

`public String adjustmentReason {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `baaId`

The ID of the benefit assignment adjustment record that the record is being created for or previewed against.

#### Signature

`public String baaId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `id`

The ID of the benefit disbursement adjustment record that is created.

If the `isPreviewMode` parameter is set to `true`, the value of this field is null.

#### Signature

`public String id {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
