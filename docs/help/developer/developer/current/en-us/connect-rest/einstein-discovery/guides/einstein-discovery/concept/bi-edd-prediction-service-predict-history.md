---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e701c0f5f681d9faf25abd892499e34ef6606da6b65d71ae91279bbe5f611be1
title: Query Prediction History
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/einstein-discovery/guides/einstein-discovery/concept/bi-edd-prediction-service-predict-history.md
canonical_url: https://developer.salesforce.com/docs/platform/einstein-discovery/guide/bi-edd-prediction-service-predict-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48446e5f3920ca1bf0f020a1b75f122a29bbbd90392ebacfd257df396152ef0a
products:
  - CRM Analytics
---

# Query Prediction History

The Einstein Prediction Service provides a REST API endpoint to query prediction histories.

## Predict History Request

```nolang
POST ​/smartdatadiscovery​/predict-history
```

## POST Request Body

Use the Predict History Input to create your request body.

In the request body, you specify the ID of the goal, the prediction history range, and a list of targets.

| Format    | Description                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `goalId`  | The ID of the prediction definition to query for historical predictions.                                                                                                                                                                                                                                                                                                                                                              |
| `targets` | A list of opportunity IDs as strings to use for the target entities of the query. The list is limited to 1 entry.                                                                                                                                                                                                                                                                                                                     |
| `range`   | An optional range for the query. Use the Predict History Range Input to specify the range. The range includes: <ul><li>`maxLookBack` an optional value to specify the number of prediction history values. `1-3` are the valid values, with a default value of `1`.</li><li>`interval` an optional value to specify the prediction history interval. Valid values are `Weekly` or `None`, with a default value of `Weekly`.</li></ul> |

## Query prediction history with a `maxLookBack` of `2`

Query the prediction history using the following API request:

```nolang
POST ​/smartdatadiscovery​/predict-history
```

Request body:

```nolang
{
    "targets" : [ "1Otxx00000000304AA" ],
    "goalId" : "1ORxx00000000509BA",
    "range" : {
        "maxLookBack" : 2
     }
}
```

## POST Response Body

The POST response is a Predict History Collection.

## Response body:

```nolang
{
    "history" : [
        {
            "target" : "006xx000001a2p3AAA",
            "predictions" : [
                {
                    "createdDate" : "2022-09-16T19:47:14.000Z",
                    "value" : "21.69962721629",
                    "model" { "id" : "1Otxx00000000304AA" }
                },
                {
                    "createdDate" : "2022-09-16T19:47:15.000Z",
                    "value" : "21.83126271983",
                    "model" { "id" : "1Otxx00000000304AA" }
                }
            ]
        }
    ],
    "range" : {
        "maxLookBack" : 2,
        "interval" : "Weekly"
    }
}
```
