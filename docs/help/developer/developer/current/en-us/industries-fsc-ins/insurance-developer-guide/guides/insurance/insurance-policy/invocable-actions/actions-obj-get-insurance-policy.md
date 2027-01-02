---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75a1ba820433abfdf3d752ff32616b9e63bab82b45a55c3a9c878698dbca480f
title: Get Insurance Policy Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/invocable-actions/actions-obj-get-insurance-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-get-insurance-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b02281d4bc6f3378731ae9293bb3db1cb90f92fe2337f54c539ce9f13606ba6
products:
  - Insurance
---

# Get Insurance Policy Action

Get the details of an insurance policy.

This action is available in API version 63.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/getInsurancePolicy`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Details|
|-----|-------|
|`insurancePolicyId`|**Type**<br/>String<br/>**Description**<br/>ID of the insurance policy to be retrieved.|

## Outputs

|Output|Details|
|------|-------|
|`contextId`|**Type**<br/>String<br/>**Description**<br/>Context ID of the retrieved insurance policy.|

## Example

Sample Request


```nolang
{
"inputs": [
       {
           "policyId": "0YTxx00000001H3GAI"
       }
   ]
}


```

Sample Response


```nolang
[
  {
    "actionName": "getInsurancePolicy",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "contextId": "0000000i18tq18g00291753332964253e35d47202c0c428785435cdfa2f44ae8"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

