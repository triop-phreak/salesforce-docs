---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50ef365522029e41c8ab4da17be34f8a0fbdbe705979b88bfaab3d948c80dfcc
title: Get Life Sciences Configuration Field Names and Values
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/invocable-actions/ls-actions-get-ls-config-key-values.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-get-ls-config-key-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 054f49a7b33802d0739652cec4ad172ffdcb35c66acd247344a2f6f810a442da
products:
  - Life Sciences
---

# Get Life Sciences Configuration Field Names and Values

Gets key-value pairs of field names and their values for Life Sciences configuration records of a given category.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/getLifeSciCnfgFieldNmAndVal`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`userId`|String|Required<br/>ID of the user for whom the configuration record is fetched.|
|`categoryName`|String|Required<br/>Name of the category whose configuration record is fetched. The category type is always `hierarchy`.|
|`fieldNamesList`|List\<String>|Optional<br/>The comma-delimited list of field names of the configuration record that’s fetched. If this parameter is empty, the invocable action returns all the fields of the given category of configuration record for the specified user.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`configurationFieldOutputRepresentations`|List\<Apex>|Collection of Apex `RestApi.LsConfigFieldOutput` records that contain key-value pairs of field names and their values belonging to the active configuration record that was fetched.|

## Example

This sample request is for the Get Life Sciences Configuration Field Names and Values action.


```nolang
{
  "inputs": [
    {
    	"userId" : "005xx00000114xxYAA",
    	"categoryName": "ProviderSummarization",
    	"fieldnamesList" : ["ProviderSummaryConfiguration"]
    }
  ]
}               
```

This sample input is for calling the Get Life Sciences Configuration Field Names and Values action from the Apex code.


```apex

Invocable.Action action = Invocable.Action.createStandardAction('getLifeSciCnfgFieldNmAndVal');
action.setInvocationParameter('userId', '005xx00000114xxYAA');
action.setInvocationParameter('categoryName', 'ProviderSummarization');
List<Invocable.Action.Result> results = action.invoke();
System.debug('result = ' + results);
                
```

This sample response is for the Get Life Sciences Configuration Field Names and Values action.


```nolang

  [
    {
        "actionName": "getLifeSciCnfgFieldNmAndVal",
        "errors": null,
        "invocationId": null,
        "isSuccess": true,
        "outcome": null,
        "outputValues": {
            "configurationFieldOutputRepresentations": [
                {
                    "value": "lsc4ce__providersummary",
                    "name": "ProviderSummaryConfiguration"
                }
            ]
        },
        "sortOrder": -1,
        "version": 1
    }
]            
```

