---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aaa1daa77c981812ed394ff2d6b1962b6a1432ae240cb3ca447758eaf6e40773
title: Build Product Territory Detailed Availability Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/invocable-actions/ls-actions-build-prod-terr-dtl-availabilities.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-build-prod-terr-dtl-availabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82b3bc6d50ad64734a5507fa1679c80a741271eeeb008f33b6cea528819fde83
products:
  - Life Sciences
---

# Build Product Territory Detailed Availability Action

Build Product Territory Detailed Availability records using existing Product Territory Availability records.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/buildProdTerrDtlAvlAction`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`productTerritoryAvailabilityId`|String|Required<br/>ID of the Product Territory Availability record for the action to execute on.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`resultText`|String|Message indicating the result of the action.|
|`success`|Boolean|Indicates if the action was successful (`true`) or not (`false`).|

## Example

This sample request is for the Build Product Territory Detailed Availability action.


```nolang
{
  "inputs": [
    {
      "productTerritoryAvailabilityId": "1Kwxx0000004CxxCAE"
    }
  ]
}
                
```

This sample input is for calling the Build Product Territory Detailed Availability action from the Apex code.


```apex

  Invocable.Action action = Invocable.Action.createStandardAction('buildProdTerrDtlAvlAction');
action.setInvocationParameter('ProductTerritoryAvailabilityId', '1Kwxx0000004CxxCAE');
List<Invocable.Action.Result> results = action.invoke();
                
```

This sample response is for the Build Product Territory Detailed Availability action.


```nolang
[
  {
    "outputValues": {
      "success": true,
      "resultText": "Product Territory Detailed Availabilities built successfully."
    }
  }
]  
```

