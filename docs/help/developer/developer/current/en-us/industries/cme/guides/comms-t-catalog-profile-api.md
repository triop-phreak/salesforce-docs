---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b8e01b96f3e75083bf81762cdf8529b45b8344a948f3117b9edc7c5eccb1717
title: Catalog Profile API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-catalog-profile-api.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-catalog-profile-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8d0898ddc896637f2e5fba87b9cc288c142020edb958e06f5f3f34662c98cab
products:
  - Industry Solutions
---
# Catalog Profile API

The Catalog Profile API uses the catalogCode, which is a unique code that identifies a catalog, to generate its data profile and cache it. You define a catalogCode when you create a sales catalog. The data profile of a catalog consists of various details combined into a single object.

The data profile contains such information as:

- List of offer IDs related to the catalog.

- Rule sets attached to offers.

- Metrics:

  - Number of promotions in the catalog.

  - Number of products in the catalog.

  - Number of parent-child items in the catalog.

## URI

/services/apexrest/{namespace}/v3/admin/catalogs/{catalogCode}/catalogprofile

## HTTP Method

GET

## URI Parameters

If you specify just one of these two parameters, it will follow the behavior described in the following table and accept your defined time for the parameter you specified. If you are using one or both parameters, you must specify them with the same values for all of the Populate Cache APIs in this sequence.

| Parameter          | Example             | Default                         | Optional/Required | Notes                                                                                                                                                                                                                                                                                                                              |
| ------------------ | ------------------- | ------------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| effectiveStartTime | 2001-07-04T12:08:56 | Current date and time           | Optional          | effectiveStartTime is the time that you want your cached catalog entries to be effective. It should be in the UTC date-time format. Your effectiveStartTime must occur after the current time for which you are executing the Populate Cache APIs or you will receive an error message.                                            |
| expirationTime     | 2001-07-04T12:08:56 | effectiveStartTime + TimeToLive | Optional          | expirationTime is the time that you want your cached catalog entries to expire. It should also be in the UTC date-time format. Your expirationTime must occur after your effectiveStartTime or you receive an error message. TimeToLive is a custom setting created in CPQ Configuration Setup. It has a default value of 30 days. |

Here is an example of how to pass the URI parameters:

```nolang
GET /services/apexrest/vlocity_cmt/v3/admin/catalogs/AS-Test-Catalog/catalogprofile?effectiveStartTime=2021-07-04T12:08:56&expirationTime=2021-08-04T12:08:56

```

## Remote API

This is an example of how you invoke the API using Apex:

```nolang
String methodName;
Map<String, Object> input = new Map<String, Object>();
Map<String, Object> output = new Map<String, Object>();
Map<String, Object> options = new Map<String, Object>();

// Setting remote parameters
methodName = 'getCatalogProfile';
input.put('apiName','CMCatalogProfile'); // required
input.put('catalogCode', 'TestCatalog'); // required
input.put('effectiveStartTime', null);   // optional
input.put('expirationTime', null);       // optional
input.put('methodName',methodName);      // required
input.put('requestURL', '/v3/admin/catalogs/TestCatalog/catalogprofile'); // required

//remote action invocation
vlocity_cmt.CpqAppHandler appHandler = new vlocity_cmt.CpqAppHandler();
appHandler.invokeMethod(methodName, input, output, options);
```

## Parallel Invocation

This API can be run in parallel for multiple catalogs. For example, if you have 100 catalogs (Catalog1, Catalog2..Catalog 100), you can run the API for all 100 catalogs in 100 parallel threads.

```nolang
THREAD1 -  GET /services/apexrest/{namespace}/v3/admin/catalogs/catalog1/catalogprofile
THREAD2 -  GET /services/apexrest/{namespace}/v3/admin/catalogs/catalog2/catalogprofile
......
THREAD100 -  GET /services/apexrest/{namespace}/v3/admin/catalogs/catalog100/catalogprofile
```

## HTTP Headers

| Header       | Description      |
| ------------ | ---------------- |
| Content-Type | application/json |

## Response Body

This example shows the JSON of catalog data profile containing the offers and metadata information:

```
{
  "profileType": "catalog",
  "code": "test",
  "data": {
    "sortedCatalogEligibilityObjectListMap": [
      "01t5w00000FbI08AAF"
    ],
    "catalogProductRelationDetails": {
      "Promotion": [],
      "Product": [
        "01t5w00000FbI08AAF"
      ]
    },
    "catalogCodeToRuleAssignments": {},
    "metrics": {
      "pcisCount": 0,
      "promosCount": 0,
      "prodsCount": 1
    }
  }
}
```

## HTTP Response Codes

| Code | Description           |
| ---- | --------------------- |
| 200  | OK                    |
| 500  | Internal Server Error |
