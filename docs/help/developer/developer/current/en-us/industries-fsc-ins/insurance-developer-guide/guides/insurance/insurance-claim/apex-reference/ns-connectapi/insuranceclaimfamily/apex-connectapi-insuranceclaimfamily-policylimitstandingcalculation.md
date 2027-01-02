---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eaab793460109bf2b7aee963b2e54bf7b709e5d5675e3a5cdcecdd0e93e3c221
title: PolicyLimitStandingCalculation(InsurancePolicyLimitStandingCalculationInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-policylimitstandingcalculation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-policylimitstandingcalculation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04bcd2627e0aeff3bb255dc4f87240d865701dad95ee732bc8d5ca994ef944f5
products:
  - Insurance
---

# PolicyLimitStandingCalculation(InsurancePolicyLimitStandingCalculationInput)

Calculate the current standing for policy limits.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsPolicyLmtCalcStandingRepresentation PolicyLimitStandingCalculation(ConnectApi.InsPolicyLmtCurrentStandingsInputRep InsurancePolicyLimitStandingCalculationInput)`

## Parameters

**_InsurancePolicyLimitStandingCalculationInput_**

- Type: [`ConnectApi.InsPolicyLmtCurrentStandingsInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-ins-policy-lmt-current-standings.md)
- Details to calculate the current standings of the insurance policy limits.

## Return Value

Type: [`ConnectApi.InsPolicyLmtCalcStandingRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-ins-policy-lmt-calc-standing.md)
