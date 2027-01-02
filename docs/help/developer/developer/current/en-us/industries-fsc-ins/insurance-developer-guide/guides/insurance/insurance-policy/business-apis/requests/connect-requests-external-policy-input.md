---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc093a1fa003e0ef12750f1aeb5da80e44db69e3e56ef7a00d22a795a8453a2f
title: External Policy Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-external-policy-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4480e3907a0bef3ff4f5a4d31800bbc5be2a3dce1e42005fb9807efa2d4d0aa
products:
  - Insurance
---

# External Policy Input

Input representation of the request to import an insurance policy from an external policy administration system.

## JSON Example


```nolang
{
  "sourceSystem": "demo-pas",
  "policyNumber": "AS-FULL-001",
  "externalPolicyId": "ext-as-full-001",
  "productCode": "autoSilver",
  "effectiveFromDate": "2026-01-01",
  "effectiveToDate": "2026-12-31",
  "nameInsuredId": "001xx000003GYkJAAW",
  "transactionType": "Issue",
  "universalPolicyNumber": "UPN-AS-FULL-001",
  "additionalFields": [
    {
      "fieldApiName": "PolicyName",
      "value": "AutoSilver Full-Hierarchy Demo"
    },
    {
      "fieldApiName": "PremiumAmount",
      "value": "1899.50"
    }
  ],
  "assets": [
    {
      "instanceKey": "a-1",
      "assetName": "Insured Vehicle",
      "productCode": "autoSilver"
    }
  ],
  "participants": [
    {
      "instanceKey": "p-1",
      "parentInstanceKey": "a-1",
      "participantName": "Primary Insured",
      "role": "Insured"
    }
  ],
  "coverages": [
    {
      "instanceKey": "cov-medpay",
      "parentInstanceKey": "a-1",
      "productCode": "medPay",
      "attributes": [
        {
          "apiName": "Limit",
          "value": "50000"
        },
        {
          "apiName": "Deductible",
          "value": "500"
        }
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|[External Policy Additional Field Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-additional-field-input.md)[]|Additional standard or custom field values for the insurance policy record.|Optional|68.0|
|`assets`|[External Policy Asset Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-asset-input.md)[]|List of customer properties insured in the policy.|Optional|68.0|
|`attributes`|[External Policy Attribute Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-attribute-input.md)[]|List of attributes of the policy.|Optional|68.0|
|`coverages`|[External Policy Coverage Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-coverage-input.md)[]|List of coverages included in the policy.|Optional|68.0|
|`effectiveCancellationDate`|String|Date when the policy cancellation is effective. Use with `transactionType` set to `Cancel`.|Optional|68.0|
|`effectiveFromDate`|String|Date that the policy is effective from.|Required|68.0|
|`effectiveToDate`|String|Date that the policy expires.|Required|68.0|
|`externalPolicyId`|String|ID of the policy in the external PAS.|Required|68.0|
|`nameInsuredId`|String|ID of the Salesforce account for the primary insured on the policy.|Required|68.0|
|`participants`|[External Policy Participant Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-external-policy-participant-input.md)[]|List of participants, including policy owners and beneficiaries, of the policy.|Optional|68.0|
|`policyNumber`|String|Number of the policy from the external PAS.|Required|68.0|
|`priorExternalPolicyId`|String|ID in the external PAS of the prior policy version that's endorsed. Use with `transactionType` set to `Endorse`.|Optional|68.0|
|`productCode`|String|Product code of the root Product2 record that's configured for this policy.|Required|68.0|
|`renewedFromExternalPolicyId`|String|ID in the external PAS of the expiring policy version that the policy is renewed from. Use with `transactionType` set to `Renew`.|Optional|68.0|
|`sourceSystem`|String|Identifier of the external Policy Administration System (PAS) that's the source of this policy.|Required|68.0|
|`transactionType`|String|Type of lifecycle operation to apply when importing the policy. Valid values are `Issue`, `Endorse`, `Renew`, and `Cancel`. Issue creates the policy, Endorse and Renew create a new linked policy version, and Cancel ends the existing policy versions. If not specified, defaults to `Issue`.|Optional|68.0|
|`universalPolicyNumber`|String|Number that uniquely identifies the policy irrespective of the source system.|Optional|68.0|

