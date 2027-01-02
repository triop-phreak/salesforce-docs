---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a59aaef124116305a92c9de6dc67c9136245b28b6ea79388625602cdb0d98db
title: Renew Insurance Policy Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/invocable-actions/actions-obj-renew-insurance-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-renew-insurance-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6ae1c6c31849c2d4f2b105004bc6c0cc637cab6136e98333ef7556a9b23a434
products:
  - Insurance
---

# Renew Insurance Policy Action

Renew an insurance policy by using a set of user inputs that represent policy details.

This action is available in API version 63.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/renewInsurancePolicy`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Details|
|-----|-------|
|`renewPolicyIAInputRep`|**Type**<br/>Apex-defined<br/>**Description**<br/>An Apex ConnectApi.RenewPolicyIAInputRep record that contains the details of the policy to be renewed.|

## Outputs

|Output|Details|
|------|-------|
|`renewedPolicyId`|**Type**<br/>String<br/>**Description**<br/>ID of the renewed policy.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "RenewPolicyIAInputRep": {
        "contextId": "d767b27ec095f9f95c5a34299e3bd6f507df23e8d0692dfed17f98dcb5b661b6",
        "policyId": "0YTxx00000001ovGAA",
        "insurancePolicy": {
          "policyName": "Renewed_Auto_Policy_00002",
          "policyNumber": "Renewed Auto Policy 00002",
          "effectiveFromDate": "2025-01-01",
          "effectiveToDate": "2025-12-31"
        },
        "transactionRecord": {
          "name": "Renew Transaction"
        },
        "billingRecord": {
          "billDayOfMonth": 15,
          "billToContact": "003xx000000001aEAA"
        },
        "additionalInput": [
          {
            "instanceKey": "AutoBundle2",
            "additionalFieldsList": [
              {
                "key": "AssetDescription__c",
                "value": "Test_AssetDescription__c"
              },
              {
                "key": "SourceSystem",
                "value": "Test_SourceSystem"
              }
            ]
          },
          {
            "instanceKey": "AutoDriver",
            "additionalFieldsList": [
              {
                "key": "ParticipantName",
                "value": "Test_ParticipantName"
              },
              {
                "key": "Participant_Hometown__c",
                "value": "Test_Participant_Hometown__c"
              }
            ]
          },
          {
            "instanceKey": "AutoRoot",
            "additionalFieldsList": [
              {
                "key": "Primary_Policy_Holder__c",
                "value": "Test_Primary_Policy_Holder__c"
              },
              {
                "key": "PolicyDescription",
                "value": "Test_PolicyDescription"
              }
            ]
          },
          {
            "instanceKey": "AutoBundle2_AutoComp1",
            "additionalFieldsList": [
              {
                "key": "Coverage_Description__c",
                "value": "Test_Coverage_Description__c"
              },
              {
                "key": "Description",
                "value": "Test_Description"
              }
            ]
          }
        ]
      }
    }
  ]
}


```

Sample Response


```nolang
[
  {
    "actionName": "renewInsurancePolicy",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "renewedPolicyId": "0YTSG000000PgX74AK"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

