---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19467ecec22065991d9a55db53d0745783e0e132842286659be106849a935ec7
title: User Export API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/additional-apis/user-export-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/user-export-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 029d75d16ed6e887d09df75405527f1214683e51c868f69c9bee07db40fc7844
products:
  - Salesforce Personalization
---
# User Export API

Use the User Export API to export user data such as segments, engagement scores, changes in engagement scores, and user activity from Marketing Cloud Personalization datasets for use in other systems.

**note:** Your Personalization contract defines the volume of records you can export using the User Export API. For more information, refer to your contract or contact your account representative.

## Method and Endpoint

`GET` `/api/dataset/<datasetId>/users.< json | csv >`

## Request URL

`https://<accountName>.<instance>.evergage.com/api/dataset/<datasetId>/users.< json | csv >`

## Request Parameters

| URL Parameter    | Required? | Description                                                                                                                                                                                                                                            |
| ---------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `accountName`    | **Yes**   | The Personalization account name. You can find the `accountName` by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if the Gears URL is `https://demo.us-1.evergage.com/`, then the account name is `demo`.        |
| `instance`       | **Yes**   | The Personalization instance identifier. You can find this value by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if the Gears URL is `https://demo.us-1.evergage.com/`, then the instance identifier is `us-1`. |
| `datasetId`      | **Yes**   | The name or identifier of the Personalization dataset you’re exporting user data from.                                                                                                                                                                 |
| `filter`         | No        | Optional Segment name or ID                                                                                                                                                                                                                            |
| `start`          | No        | Optional start time in epoch milliseconds used for engagement statistics                                                                                                                                                                               |
| `end`            | No        | Optional end time in epoch milliseconds used for engagement statistics                                                                                                                                                                                 |
| `segmentationId` | No        | Optional segmentation identifier                                                                                                                                                                                                                       |
| `segmentId`      | No        | Optional segment identifier                                                                                                                                                                                                                            |
| `pageSize`       | No        | Number of records to return. Returns all records unless specified.                                                                                                                                                                                     |
| `page`           | No        | Page number of records to show, starting at zero for the first page. Starts at zero unless specified.                                                                                                                                                  |
| `includeGeo`     | No        | Set as `true` to include user location details                                                                                                                                                                                                         |

## Authorization

`Authorization: Basic <base64-encoded-API-token>`

The User Export API uses API tokens to authenticate requests. Your API token must be a strict Base64 encoding of your API Key ID and its API Secret Key, separated by a colon. You can use an existing API token if it has the required permissions. Alternatively, you can ask an account administrator to generate a new one from the Personalization UI. For more information on API tokens, see [Personalization API Tokens](https://help.salesforce.com/s/articleView?id=sf.mc_pers_api_tokens.htm) on Salesforce Help.

Alternatively, if you use [cURL](https://curl.se/docs/manpage.html) to interact with the API, you can send your API Key ID and its API Key Secret using the `-u "apiKeyId:apiKeySecret"` command-line option. cURL automatically converts the `apiKeyId:apiKeySecret` pair into a Base64-encoded string and adds the `Authorization: Basic <base64-encoded-API-token>` to the request header. For an example of how to pass your API credentials in a cURL request, refer to the [Example](#example) section in this article.

## Example

The following is an example GET request sent using cURL that retrieves user data in the JSON format from the specified Personalization dataset.

**note:** The following example request passes API credentials using the `-u` command-line option.

```bash
curl -u "apiKeyId:apiKeySecret" \
     https://<accountName>.<instance>.evergage.com/api/dataset/<datasetId>/users.json
```

The preceding example cURL request generates this example response in the JSON format.

```json
[
  {
    "name": "john.doe@example.com",
    "engagementScore": 0.012,
    "engagementPercentChange": 0.002,
    "firstActivity": 1358957180647,
    "lastActivity": 1359066698647,
    "totalActions": 0,
    "attributes": {},
    "accountName": "Acme, Inc.",
    "displayName": "John Doe",
    "segments": []
  }
]
```

Here's an example in Node.js of how you can use the User Export API. In this example, the `fetchEvergageData()` function is called with the appropriate parameters to log user data from the specified Personalization dataset to the console.

```javascript
function fetchEvergageData(accountName, instance, datasetId, apiKeyId, apiKeySecret) {
  var authorizationString = btoa(apiKeyId + ":" + apiKeySecret);

  var options = {
    method: "GET",
    hostname: accountName + "." + instance + ".evergage.com",
    port: 443,
    path: "/api/dataset/" + datasetId + "/users.json",
    headers: {
      Authorization: "Basic " + authorizationString,
    },
  };

  var req = https.request(options, function (res) {
    var chunks = [];

    res.on("data", function (chunk) {
      chunks.push(chunk);
    });

    res.on("end", function (chunk) {
      var body = Buffer.concat(chunks);
      console.log(body.toString());
    });

    res.on("error", function (error) {
      console.error(error);
    });
  });

  req.end();
}
```

**note:** Exporting a large number of users can result in duplicate entries for the same user, especially if the user is updated just before or while the export is being processed. In such cases, the most current record for that user is always the last one in the export.

## See Also

- _Salesforce Help_: [Personalization API Tokens](https://help.salesforce.com/s/articleView?id=sf.mc_pers_api_tokens.htm)
