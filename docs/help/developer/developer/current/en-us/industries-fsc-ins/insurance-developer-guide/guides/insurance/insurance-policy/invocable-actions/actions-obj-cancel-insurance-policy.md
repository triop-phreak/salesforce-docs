---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d205c883bc76457a2c84d7fec8d2bb78c6c4e5768a237d92a19126af52de1fd
title: Cancel Insurance Policy Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/invocable-actions/actions-obj-cancel-insurance-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-cancel-insurance-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4124af8334a7184b605f921a5a7eeb0161ca4c2524303e7a004a774d654e96ff
products:
  - Insurance
---

# Cancel Insurance Policy Action

Cancel an insurance policy by using a set of user inputs that represent policy details.

This action is available in API version 63.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/cancelInsurancePolicy`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Details|
|-----|-------|
|`cancelPolicyIAInputRep`|**Type**<br/>Apex-defined<br/>**Description**<br/>An Apex ConnectApi.CancelPolicyIAInputRep record that contains details of the policy to be canceled.|

## Outputs

|Output|Details|
|------|-------|
|`cancelPolicyIAOutputRep`|**Type**<br/>Apex-defined<br/>**Description**<br/>An Apex ConnectApi.CancelPolicyIAOutputRep record that contains the details of the policy that's canceled.|

## Example

Sample Request


```nolang
{
   "inputs": [
       {
           "CancelPolicyIAInputRep": {
               "policyId": "0YTxx00000001H3GAI",
               "effectiveDate": "2024-09-08",              
               "transactionRecord":{                            
                   "name": "Cancel Transaction"
               }
           }
       }
   ]
}

```

Sample Response


```nolang
{
  "actionName": "cancelInsurancePolicy",
  "errors": null,
  "invocationId": null,
  "isSuccess": true,
  "outcome": null,
  "outputValues": {
    "CancelPolicyIAOutputRep": {
      "impactedPolicyVersions": [
        "0YTSG000000PgSH4A0"
      ],
      "refund": {
        "premium": "133.4",
        "tax": "21.3",
        "fee": "32.3"
      },
      "sortOrder": -1,
      "version": 1
    }
  }
}

```

