---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3703cc5bde4f6ab1fe3beee02b4724a569580c3cb9582d24da0670a37fcca952
title: Get Insurance Policy Current Standings Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/invocable-actions/actions-obj-get-insurance-policy-current-standings.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-get-insurance-policy-current-standings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f9c5dc46c6d13eb8ab794b2d8459c1b863a06116e94f7da0cc29f7a55ee1569
products:
  - Insurance
---

# Get Insurance Policy Current Standings Action

Get the current standings of the insurance policy.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/getInsPolicyCurrentStandings`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`getInsPlcyCurrStndInputRep`|Apex-defined|Required. An Apex [ConnectApi.GetInsPlcyCurrStndInputRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-get-ins-plcy-curr-stnd-input-re.md) record that contains the details to retrieve the consumed and available limits for the policy or claim.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`getInsPlcyCurrStndOutputRep`|Apex-defined|An Apex [ConnectApi.GetInsPlcyCurrStndOutputRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-get-ins-plcy-curr-stnd-output-re.md) record that contains the details of the consumed and available limits that are retrieved for the policy claim.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "getInsPlcyCurrStndInputRep": {
        "policyId": "01t000000000000001",
        "claimId": null,
        "policyParticipantId": null,
        "policyAssetId": null,
        "policyCoverageId": null,
        "claimCoverageId": null,
        "options": {
          "viewOption": "showAllPolicyCoverages",
          "shouldIncludePendingAmount": true
        }
      }
    }
  ]
}
```

Sample Response


```nolang
[
  {
    "actionName": "getInsPolicyCurrentStandings",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "getInsPlcyCurrStndOutputRep": [
        {
          "iplStandingCalcOutputNodes": [
            {
              "amounts": {
                "initialAmount": 500,
                "pendingAmount": 25,
                "predictedRemainingAmount": 325,
                "remainingAmount": 350,
                "totalUsedAmount": 150
              },
              "coverageInfo": {
                "claimCoverageId": "1TDSG0000007HU84AM",
                "claimId": "0cYSG000000UYlq2AG",
                "policyAssetId": "0cYSG000000UYzt2XY",
                "policyCoverageId": "0cYSG000000UYlq2AG",
                "policyParticipantId": "sdfbdsf976sff",
                "subCoverageName": "auto-parts"
              },
              "limitAttributes": {
                "applicableAction": [
                  "PaymentAttempted"
                ],
                "durationType": "PolicyTerm",
                "category": "LimitCurrency",
                "policyLimitStandingKey": "PolicyCover LimitCurrency"
              },
              "mappedScopes": {
                "parentMappedScopeId": "a0MS70000004oVfIAI",
                "prodtAttrMappedScopeId": "a0MS70000004oVgIAI"
              },
              "values": {
                "initialValue": 10000,
                "pendingValue": 500,
                "predictedRemainingValue": 8000,
                "remainingValue": 8500,
                "totalUsedValue": 1500
              }
            }
          ]
        }
      ]
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

