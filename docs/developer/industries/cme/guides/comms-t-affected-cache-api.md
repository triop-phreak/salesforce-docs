---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cda20b5a98f59a4946cf0554b7e5d63f3b911179037609f03a2cfbe094bdf487
title: Affected Cache API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-affected-cache-api.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-affected-cache-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42de1b93594a03b495089bcc906ec86823618693fd30d74ac7e4b9911da81aec
products:
  - Industry Solutions
---
# Affected Cache API

The Get Affected Cache API gets the cached records affected by the derived cachedAPIChange objects received from the [Derive Change Entities API](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-derive-change-entities-api.md).

This API takes the derived cachedAPIchange Ids as input and maps them to the cachedAPIResponse entries that are affected by the derived Ids. The system internally creates a cachedAPIChangeEntry using the Id of the cachedAPIchange object passed in the input and the affected response from the CachedAPIResponse object. If you add a new offer, then there are no cachedAPIResponse objects present and no entities in CachedAPIResponse object are affected. In this case, the cacheKey field of CachedAPIChangeEntry object would be null.

The default value of the `CacheAPI.RegenerateBasket` custom setting is `regenerate`. This setting specifies whether to invalidate or regenerate the Digital Commerce API basket cache as part of the regenerate process. You can set this to invalidate only the basket records and not regenerate them.

For example, if you have made a pricing change and computed the impacted entities from the [Derive Change Entities API](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-derive-change-entities-api.md), then posting this change determines which cached records have been impacted due to this derivation (regeneration case).

You can obtain the List\<cachedAPIChangeIds> or cachedAPIChangeIds required in the request body of this API from the cachedAPIChangeIds node in the response body of the [Derive Change Entities API](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-derive-change-entities-api.md).

There are up to three different API calls provided by the action nodes of this API's response. They are:

- invalidateAction (required): Invalidates the cache entries that have become inaccurate due to catalog offer changes. You must pass the cachedAPIResponseIds provided in the invalidateAction node received in the response from Get Affected Cache.

  For example: `POST /services/apexrest/vlocity_cmt/v3/admin/catalogs/regenerate/invalidate?expirationTime=2021-08-24T12:08:56`

  If you run the invalidateAction then call regenerateAction while the parameter is set to invalidateAction, the cache is left in an invalidated state.

- generateAction: This call is required if the generateAction node is present in the response from Get Affected Cache. If you have at least one offer availability change based on the response you received from the Get Affected Cache, then you must execute certain populate cache APIs again using the catalog codes provided in the response. For example, you may receive the generateAction asking you to perform five of the populate cache APIs with the catalog code AS_hierarchywithpromotion.

- regenerateAction: If you receive regenerateAction nodes in your response from GetAffectedCache, then you must execute an API call for each node in the chronological sequence provided, for example, perform the node with Sequence 8, followed by the node with Sequence 9, etc. You must append the ChangeEntryId parameter and its provided value to the URI.

  For example: `POST /v3/admin/catalogs/{value}/offers/{value}/{APIname}?ChangeEntryId={value}`

These three API calls must be executed with the invalidateAction calls first, followed by the generateAction calls, and finally the regenerateAction calls. In some cases, you do not need to perform generateAction calls, and you do not receive a corresponding node.

## URI

/services/apexrest/vlocity_cmt/v3/admin/catalogs/regenerate/affectedCache

## HTTP Method

POST

## URI Parameters

You can make this cache effective from a future date using the cacheEffectiveStartTime parameter. Here is an example of how to use it:

| Parameter               | Example             | Default | Optional/Required | Notes                                                                       |
| ----------------------- | ------------------- | ------- | ----------------- | --------------------------------------------------------------------------- |
| cacheEffectiveStartTime | 2021-08-24T12:08:56 | Null    | Optional          | This parameter is for future-dated cache. The format is YYYY-MM-DDThh:mm:ss |

```nolang
POST
/services/apexrest/vlocity_cmt/v3/admin/catalogs/regenerate/affectedCache?cacheEffectiveStartTime=2021-08-24T12:08:56
```

## Request Body Parameters

| Parameter          | Data Type | Description                                                                                                                                          | Optional/Required |
| ------------------ | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| cachedAPIChangeIds | String    | Unprocessed cachedAPIChange Ids are the output of the [Derive Change Entities APIDerive Change Entities API](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-derive-change-entities-api.md), | Required          |

## Sample Post Body

This is a sample post for cachedAPIChangeIds.

```nolang
{
    "cachedAPIChangeIds": [
        "a4Q5g000000TmqjEAC",
        "a4Q5g000000TmqkEAC",
        "a4Q5g000000TmqlEAC",
        "a4Q5g000000TmqmEAC",
        "a4Q5g000000TmqnEAC",
        "a4Q5g000000TmqoEAC"
    ]
}
```

## Sample Input

cachedAPIChangeIds contain derived Ids from the cached API change object, which could be a list of changes.

This is sample input for cachedAPIChangeIds.

```nolang
{
    "cachedAPIChangeIds": [
        "a4Q5g000000TmqjEAC",
        "a4Q5g000000TmqkEAC",
        "a4Q5g000000TmqlEAC",
        "a4Q5g000000TmqmEAC",
        "a4Q5g000000TmqnEAC",
        "a4Q5g000000TmqoEAC"
    ]
}
```

## Remote API

This is an example of how you invoke the API using Apex:

```nolang
String methodName;
Map<String, Object> input = new Map<String, Object>();
Map<String, Object> output = new Map<String, Object>();
Map<String, Object> options = new Map<String, Object>();
// Setting remote parameters
methodName = 'getAffectedResponseEntity';
input.put('methodName',methodName);//required
input.put('apiName','regenerate'); //requires
List<Id> cachedAPIChangeMap = new List<Id>();
cachedAPIChangeMap.add('a4Q5g000000PQiKEAW');
input.put('cachedAPIChangeIds',cachedAPIChangeMap); //required
//remote action invocation
regen_234_1.CpqAppHandler appHandler = new regen_234_1.CpqAppHandler();
appHandler.invokeMethod(methodName, input, output, options);
```

## Parallel Invocation

You can run this API in parallel for different cachedAPIChangeIds. For example, if there are 100 unprocessed cachedAPIChange entries from the DeriveChangeAPI (CAC1, CAC2.....CAC100), you can run parallel threads of the Derive Change API with each individual cachedAPIChangeIds.

```nolang
THREAD1 -  POST /services/apexrest/vlocity_cmt/v3/admin/catalogs/regenerate/affectedCache
           Body : {"cachedAPIChangeIds":CAC1}
THREAD2 -  POST /services/apexrest/vlocity_cmt/v3/admin/catalogs/regenerate/affectedCache
           Body : {"cachedAPIChangeIds":CAC2}
THREAD3 -  POST /services/apexrest/vlocity_cmt/v3/admin/catalogs/regenerate/affectedCache
           Body : {"cachedAPIChangeIds":CAC3}
.
.
.
.
THREAD100 -  POST /services/apexrest/vlocity_cmt/v3/admin/catalogs/regenerate/affectedCache
            Body : {"cachedAPIChangeIds":CAC100}
```

## HTTP Headers

| Header       | Description      |
| ------------ | ---------------- |
| Content-Type | application/json |


## Response Body

The return status indicates success or failure with a reason for the error. List\<Records> may include records that could be a generateAction, regenerateAction, or invalidateAction node.

```
{
  "records": [
    {
      "Sequence": 6,
      "regenerateAction": {
        "offersItem": {
          "rest": {
            "requestBody": {
              "offerIds": [
                "01t5g000001q3wWAAQ"
              ]
            },
            "params": {
              "ChangeEntryId": "a525g000000CjbQAAS",
              "forceinvalidatecache": true,

            },
            "link": "/v3/admin/catalogs/CM_CAT_B/offersitem",
            "method": "POST"
          }
        }
      }
    },
    {
      "Sequence": 7,
      "regenerateAction": {
        "getOffers": {
          "rest": {
            "requestBody": null,
            "params": {
              "pagesize": "20",
              "offset": "0",
              "context": "{\"AF\":\"false\",\"AT\":\"false\"}",
              "ChangeEntryId": "a525g000000CjaBAAS",
              "forceinvalidatecache": true
            },
            "link": "/v3/catalogs/CM_CAT_B/offers",
            "method": "GET"
          }
        }
      }
    },
    {
      "Sequence": 9,
      "regenerateAction": {
        "getOfferDetails": {
          "rest": {
            "requestBody": null,
            "params": {
              "forceinvalidatecache": true,
              "ChangeEntryId": "a525g000000CjVaAAK",
              "context": "{\"AF\":\"true\",\"AT\":\"true\"}"
            },
            "link": "/v3/catalogs/CM_CAT/offers/POPA",
            "method": "GET"
          }
        }
      }
    },
    {
      "Sequence": 10,
      "regenerateAction": {
        "bundleWrapper": {
          "rest": {
            "requestBody": {

            },
            "params": {
              "forceinvalidatecache": true,
              "ChangeEntryId": "a525g000000CjVbAAK"
            },
            "link": "/v3/admin/catalogs/mobiles/offers/01t4W00000BgarjQAB/bundlewrapper",
            "method": "POST"
          }
        }
      }
    },
    {
      "Sequence": 11,
      "regenerateAction": {
        "basket": {
          "rest": {
            "requestBody": {
              "basketAction": "addWithNoConfig",
              "offer": [
                "POPA",
                "PB"
              ]
            },
            "params": {
              "forceinvalidatecache": true,
              "ChangeEntryId": "a525g000000Cni3AAC",
              "oldCacheKey": "d88da4dfb8a0810947942cc885a83f82"
            },
            "link": "/v3/catalogs/CM_CAT/basket",
            "method": "POST"
          }
        }
      }
    },
    {
      "invalidateAction": {
        "invalidateCachedResponse": {
          "rest": {
            "requestBody": {
              "cachedAPIResponseIds": [
                "a0a5g0000005JbKAAU",
                "a0a5g0000005JaGAAU",
                "a0a5g0000005JbTAAU",
                "a0a5g0000005JbUAAU",
                "a0a5g0000005JbVAAU",
                "a0a5g0000005JbWAAU"
              ]
            },
            "params": {

            },
            "link": "/v3/admin/catalogs/regenerate/invalidate",
            "method": "POST"
          }
        }
      }
    },
    {
      "generateAction": {
        "catalogCodes": [
          "CM_CAT_B",
          "CM_CAT"
        ],
        "apiNames": [
          "catalogprofile",
          "ruleSetCombination",
          "contextDimension",
          "contextCombination",
          "contextEligibility"
        ]
      }
    }
  ],
  "errorCode": "INVOKE-200",
  "error": "OK"
}
```

## HTTP Response Codes

| Code | Description           |
| ---- | --------------------- |
| 200  | OK                    |
| 500  | Internal Server Error |
