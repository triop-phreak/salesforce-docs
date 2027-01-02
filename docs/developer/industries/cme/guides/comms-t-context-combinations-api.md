---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eeec22100ab1b85af1ddfa70e7ea4ea5b6c2a54a8177ac74fdb7f5fce317cc43
title: Context Combinations API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-context-combinations-api.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-context-combinations-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11404e7f0259fbee2417441376691c03693d253dbe4eea8f0d01076015a18aa0
products:
  - Industry Solutions
---
# Context Combinations API

The Context Combinations API generates a cartesian product of all the sets of dimension combination values passed in the request body. If a context dimension is not passed in the request, all the valuesForCaching are used for that dimension to generate the cartesian product. This API also returns a cache key that is required by the context eligibility API.

Keep the pageSize option under 20 to avoid reaching Salesforce governor limits.

You can obtain the dimensions required for the request body of this API from the apiResponse node in the response body of the [Context Dimensions API](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-context-dimensions-api.md). The code for each element in the API response becomes the key of the dimensions hash map and the valuesForCaching forms its values.

## Precondition

You must first run the [Context Dimensions API](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-context-dimensions-api.md) to obtain the dimensions required for the request body of this API.

## URI

/services/apexrest/{namespace}/v3/admin/catalogs/{catalogCode}/contextcombinations

## HTTP Method

POST

## URI Parameters

If you specify just one of these two parameters, it follows the behavior described in the table below and accepts your defined time for the parameter you specified. If you are using one or both parameters, you must specify them with the same values for all of the Populate Cache APIs in this sequence.

| Parameter          | Example             | Default                         | Optional/Required | Notes                                                                                                                                                                                                                                                                                                                              |
| ------------------ | ------------------- | ------------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| effectiveStartTime | 2001-07-04T12:08:56 | Current date and time           | Optional          | effectiveStartTime is the time that you want your cached catalog entries to be effective. It should be in the UTC date-time format. Your effectiveStartTime must occur after the current time for which you are executing the Populate Cache APIs or you will receive an error message.                                            |
| expirationTime     | 2001-07-04T12:08:56 | effectiveStartTime + TimeToLive | Optional          | expirationTime is the time that you want your cached catalog entries to expire. It should also be in the UTC date-time format. Your expirationTime must occur after your effectiveStartTime or you receive an error message. TimeToLive is a custom setting created in CPQ Configuration Setup. It has a default value of 30 days. |

Here is an example of how to pass the URI parameters:

```nolang
GET /services/apexrest/vlocity_cmt/v3/admin/catalogs/AS-Test-Catalog/contextcombinations?effectiveStartTime=2021-07-04T12:08:56&expirationTime=2021-08-04T12:08:56
```

## Request Body Parameters

For example,

<sfdocstbl><table><col /><col /><col /><col /><col /><thead><tr><th><p>Parameter</p></th><th><p>Data Type</p></th><th><p>Description</p></th><th><p>Default</p></th><th><p>Optional/Required</p></th></tr></thead><tbody><tr><td><p>dimensions</p></td><td><p>Map/Dictionary/Associative array</p> <p>Key = String</p> <p>Value = List of strings</p></td><td><p>Map containing only the dimensions for which you want to reduce the number of values used for creating combinations. This API lets you generate only cached entries for specific context dimensions and values, for example, you can calculate combinations for Gold and Silver values for an Account SLA dimension.</p> <p>You can leave this parameter blank if you want to perform all the context combinations relevant to your sales catalog or are not using any context dimensions with your catalog.</p> <p>You can obtain the dimensions required for the request body of this API from the apiResponse node in the response body of the <a>Context Dimensions API</a>.</p></td><td><p>N/A</p></td><td><p>Required</p></td></tr><tr><td><p>pagesize</p></td><td><p>Positive integer</p></td><td><p>Number of entries to process</p></td><td><p>20</p></td><td><p>Optional</p></td></tr><tr><td><p>offset</p></td><td><p>Non-negative integer</p></td><td><p>Index of the entry from which to start processing</p></td><td><p>0</p></td><td><p>Optional</p></td></tr></tbody></table></sfdocstbl>

```nolang
{
    "dimensions": {
    },
    "pagesize": 4,
    "offset":12
}
```

## Sample Request Body

This is a sample request for a catalog without rules assigned to its offers.

```nolang
{
    "dimensions": { // This map defines the deviations that you want from the default behavior of the API. If you want the default behavior i.e. populate all combinations, you can leave this hashmap blank.
        "D1": [
            "V1",
            "V2"
        ],
        "D2": [
            "V3",
            "V4"
        ],
        "D3": [
            "V5",
            "V6"
        ],
        "D4": [
            "V7",
            "V8"
        ]
    },
    "pagesize": 4,
    "offset":12
}

Here there are 4 dimensions and for each dimension, there are two values.
Hence there are 16 possible combinations of dimensions:

D1:V1, D2:V3, D3:V5, D4:V7
D1:V1, D2:V3, D3:V5, D4:V8
D1:V1, D2:V3, D3:V6, D4:V7
D1:V1, D2:V3, D3:V6, D4:V8

D1:V1, D2:V4, D3:V5, D4:V7
D1:V1, D2:V4, D3:V5, D4:V8
D1:V1, D2:V4, D3:V6, D4:V7
D1:V1, D2:V4, D3:V6, D4:V8

D1:V2, D2:V3, D3:V5, D4:V7
D1:V2, D2:V3, D3:V5, D4:V8
D1:V2, D2:V3, D3:V6, D4:V7
D1:V2, D2:V3, D3:V6, D4:V8

D1:V2, D2:V4, D3:V5, D4:V7
D1:V2, D2:V4, D3:V5, D4:V8
D1:V2, D2:V4, D3:V6, D4:V7
D1:V2, D2:V4, D3:V6, D4:V8

The above API call will return 4 combinations starting from the 12th combination. i.e.

D1:V2, D2:V4, D3:V5, D4:V7
D1:V2, D2:V4, D3:V5, D4:V8
D1:V2, D2:V4, D3:V6, D4:V7
D1:V2, D2:V4, D3:V6, D4:V8
```

## Remote API

This is an example of how you invoke the API using Apex:

```nolang
String methodName;
String requestBodyJSON;
Map<String, Object> input = new Map<String, Object>();
Map<String, Object> output = new Map<String, Object>();
Map<String, Object> options = new Map<String, Object>();

// Setting remote parameters
methodName = 'getContextCombinations';
requestBodyJSON = '{"dimensions":{"D1":["V1","V2"],"D2":["V4","V5"]},"offset":20,"pagesize":10}';
input.put('apiName','CMContextCombinations'); // required
input.put('catalogCode', 'TestCatalog');    // required
input.put('effectiveStartTime', null);      // optional
input.put('expirationTime', null);          // optional
input.put('requestBody', requestBodyJSON);  // required
input.put('methodName',methodName);         // required
input.put('requestURL', '/v3/admin/catalogs/TestCatalog/contextcombinations'); //required

//remote action invocation
vlocity_cmt.CpqAppHandler appHandler = new vlocity_cmt.CpqAppHandler();
appHandler.invokeMethod(methodName, input, output, options);
```

## Parallel Invocation

You can run this API in parallel for multiple catalogs. For example, you may have 100 catalogs (Catalog1, Catalog2..Catalog 100). Each catalog has five dimensions with three values each. This gives you a total of 243 combinations for each catalog. If you have a page size of 20, this gives you 13 pages per catalog with a total of 1,300 combinations. Each of these pages can be populated in parallel threads.

```nolang
THREAD1 -  POST /services/apexrest/{namespace}/v3/admin/catalogs/catalog1/contextcombinations
THREAD2 -  POST /services/apexrest/{namespace}/v3/admin/catalogs/catalog1/contextcombinations
...
THREAD13 - POST /services/apexrest/{namespace}/v3/admin/catalogs/catalog1/contextcombinations
THREAD14 - POST /services/apexrest/{namespace}/v3/admin/catalogs/catalog2/contextcombinations
......
THREAD1300 - POST /services/apexrest/{namespace}/v3/admin/catalogs/catalog100/contextcombinations
```

## HTTP Headers

| Header       | Description      |
| ------------ | ---------------- |
| Content-Type | application/json |

## Response Body

This example shows a cartesian product of dimension combination values passed in the request body.

```
{
    "cacheKey": "fac5fff741e461da4b74355c892277ec",
    "apiResponse": [
        {
            "D1": "V1",
            "D2": "V4"
        },
        {
            "D1": "V1",
            "D2": "V5"
        },
        {
            "D1": "V2",
            "D2": "V4"
        },
        {
            "D1": "V2",
            "D2": "V5"
        }
    ],
    "catalogCode": "allDimensionProductsCatalog-",
    "errorCode": "INVOKE-200",
    "error": "OK"
}
```

## HTTP Response Codes

| Code | Description           |
| ---- | --------------------- |
| 200  | OK                    |
| 500  | Internal Server Error |
