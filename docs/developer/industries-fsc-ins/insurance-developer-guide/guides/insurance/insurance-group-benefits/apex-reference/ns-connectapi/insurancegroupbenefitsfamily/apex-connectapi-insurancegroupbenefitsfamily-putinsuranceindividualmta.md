---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19ee0679ab02c397a08d5ae5f40c91d7b5e889b0d330a1b334e083dd5cb85fff
title: putInsuranceIndividualMta(insuranceIndividualMtaInputParam, memberId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-putinsuranceindividualmta.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-putinsuranceindividualmta.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 418ecd8c3bc4f0177ba6d68491e81f0c751cf384b6962c5428f0ed278d26849d
products:
  - Insurance
---

# putInsuranceIndividualMta(insuranceIndividualMtaInputParam, memberId)

Apply a mid-term adjustment to the insurance policies of a group census member.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceIndividualMtaOutputRepresentation putInsuranceIndividualMta(ConnectApi.InsuranceIndividualMtaInputRepresentation insuranceIndividualMtaInputParam, String memberId)`


## Parameters

**_insuranceIndividualMtaInputParam_**

- Type: [`ConnectApi.InsuranceIndividualMtaInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-individual-mta.md)
- Optional flow, plan, and repricing settings that are used to apply the mid-term adjustment to the member's policies.

**_memberId_**

- Type: String
- ID of the group census member whose policies are adjusted.

## Return Value

Type: [`ConnectApi.InsuranceIndividualMtaOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-individual-mta-output.md)
