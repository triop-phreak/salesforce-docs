---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64020728d911d61d4fa0a223b751a18e6d3609adbc54a37a36dded231c7db423
title: Renew Insurance Policies Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/invocable-actions/actions-obj-renew-insurance-policies.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-renew-insurance-policies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8170d54b00d2d565d2de906deef45a158c048215ac13b377d484c2bab89e16eb
products:
  - Insurance
---

# Renew Insurance Policies Action

Process the renewal of insurance policies in bulk.

This action is available in API version 64.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/renewInsurancePolicies`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`renewInsurance​Policies​IAInputRep`|Apex-defined|Required. A collection of Apex input records that contain details of the insurance policies to be renewed. See [`ConnectApi.RenewInsurancePoliciesIAInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-renew-ins-policy-async-i-a-input-re.md) for the list of input parameters.|

## Outputs

No output representation as it's an async invocable action, which publishes the request to a queue for processing.

## Example

**POST**

This example shows a sample request for the Renew Insurance Policies action.


```nolang
 {
    "inputs": [
        {
            "RenewInsurancePoliciesIAInputRep": {
                "policyId": "0YTIU000000xUi14AE",
                "jobIdentifier": "testJob368",
                "executeConfigurationRules": true,
                "executeQualificationRules": true,
                "issueQuote": false,
                "sameTenure": true
                "priceBookId": "01sxx0000005pyfAAA",
                "productSellingModel": "One Time",
                "flowAPINameWithNamespace":"abc",
                "executePricing": false,
                "fieldSetIds" : {
                   "policyFieldSetId":"0YTIU000000xUi14AE",
                   "assetFieldSetId" : "0YTIU000000xUi14AE",
                   "participantFieldSetId" : "0YTIU000000xUi14AE",
                   "coverageFieldSetId" : "0YTIU000000xUi14AE",
                }
            }
        }
    ]
}
```

