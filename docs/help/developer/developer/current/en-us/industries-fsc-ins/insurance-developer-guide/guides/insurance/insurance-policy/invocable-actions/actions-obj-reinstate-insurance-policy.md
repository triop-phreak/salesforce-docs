---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93dffa6ebcd9db329f7a3c5fd8243ffcd4211c82964f8f3a817188f281408fde
title: Reinstate Insurance Policy Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/invocable-actions/actions-obj-reinstate-insurance-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-reinstate-insurance-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b592edb491628c4af4b3fb407908668f7552f9892d7a1c57977426c2322acee
products:
  - Insurance
---

# Reinstate Insurance Policy Action

Reinstate a previously canceled insurance policy.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/reinstateInsurancePolicy`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`reinstatePolicy​InputRep`|Apex-defined|Required. An Apex [ConnectApi__ReinstatePolicyInputRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-reinstate-policy-i-a-input-re.md) record that contains the policy details to reinstate the insurance policy. To calculate billing, specify `billingRecord` details if Career Billing is enabled in your org.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`reinstatedPolicyId`|string|ID of the reinstated insurance policy.|

## Example

**POST**

This is a sample request to call this invocable action.


```nolang
{
  "inputs": [
    {
      "ReinstatePolicyInputRep": {
        "policyId": "0YTxx0000004CdeFGH",
        "effectiveDate": "2024-12-30",
        "insurancePolicy": {
          "policyName": "Auto Insurance",
          "policyNumber": "PLC5678987",
          "effectiveFromDate": "2024-01-01",
          "effectiveToDate": "2024-12-31",
          "referencePolicyNumber": "PLC56011213"
        },
        "transactionRecord": {
          "name": "Cancel Policy Transaction"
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

This is a sample request to call this invocable action from Apex code.


```nolang
// Create the standard Invocable Action for policy reinstatement
Invocable.Action action = Invocable.Action.createStandardAction('reinstateInsurancePolicy');

// Instantiate the input object for the policy reinstatement
ConnectApi.ReinstatePolicyInputRep policyInput = new ConnectApi.ReinstatePolicyInputRep();

// Required: Set the Policy ID of the policy to be reinstated
policyInput.policyId = '0YTxx00000000PpGAI';

// Optional: Populate Insurance Policy details
ConnectApi.InsPolicyIAInputRep insurancePolicy = new ConnectApi.InsPolicyIAInputRep();
insurancePolicy.policyName = 'Health Insurance Policy Reinstated';
insurancePolicy.policyNumber = 'HIPE12';

// Assign the insurance policy input to the main input object
policyInput.insurancePolicy = insurancePolicy;

// Optional: Add additional input fields (custom fields, etc.)
List<ConnectApi.AdditionalFieldIARep> additionalFields = new List<ConnectApi.AdditionalFieldIARep>();

ConnectApi.AdditionalFieldIARep additionalFieldElement = new ConnectApi.AdditionalFieldIARep();
additionalFieldElement.key = 'Currency__c';
additionalFieldElement.value = '6700';

additionalFields.add(additionalFieldElement);

// Create a wrapper for the additional input fields per policy instance

List<ConnectApi.InsPolicyAddlInputIARep> addlInputIARep = new List<ConnectApi.InsPolicyAddlInputIARep>();

ConnectApi.InsPolicyAddlInputIARep addlInputIARepElement = new ConnectApi.InsPolicyAddlInputIARep();
addlInputIARepElement.instanceKey = 'AutoSilver'; // Logical key representing the policy instance
addlInputIARepElement.additionalFieldsList = additionalFields;

addlInputIARep.add(addlInputIARepElement);

// Assign additional input to the main input object
policyInput.additionalInput = addlInputIARep;

// Optional: Populate Transaction record information
ConnectApi.InsPolicyTrxnIAInputRep transactionRecord = new ConnectApi.InsPolicyTrxnIAInputRep();
transactionRecord.name = 'Apex IA Transaction'; // A label for the transaction
policyInput.transactionRecord = transactionRecord;


action.setInvocationParameter('ReinstatePolicyInputRep', policyInput);
List<Invocable.Action.Result> results = action.invoke();

System.debug('Reinstate Invocable Action result = ' + results);
```

This is a sample response when you call this action.


```nolang
[
  {
    "actionName": "reinstateInsurancePolicy",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "reinstatedPolicyId": "15Uxx0000004CUWEA2"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

