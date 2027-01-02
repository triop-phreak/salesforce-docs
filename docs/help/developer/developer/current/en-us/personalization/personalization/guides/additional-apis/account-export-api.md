---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54c9c3da0159e2b27946e56e100f10c8d74a9bcebc089c5924bae0ad73b3859b
title: Account Export API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/additional-apis/account-export-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/account-export-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c51af6960a89f082cccce895b50dbbe17a1677f985ca6b18b83ccdbd550bf170
products:
  - Salesforce Personalization
---
# Account Export API

The Marketing Cloud Personalization Account Export API helps you retrieve account-level data from datasets such as segments, engagement scores, change in engagement scores, and customer activity for use in other systems.

Your Personalization contract defines the volume of records you can export using the Account Export API. For more information, refer to your contract or contact your account representative.

**important:** Account Profiles was retired in August 2024. For more information, see [Personalization Account Profiles Retirement](https://help.salesforce.com/s/articleView?id=001744617&type=1).

## Exporting Account Data via API

Export account data from a Personalization dataset.

### Method and Endpoint

`GET` `/api/dataset/<datasetId>/accounts.< json | csv >`

### Request URL

`https://<accountName>.<instance>.evergage.com/api/dataset/<datasetId>/accounts.< json | csv >`

### Request Parameters

| URL Parameter    | Required? | Description                                                                                                                                                                                                                                            |
| ---------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `accountName`    | Yes       | The Personalization account name. You can find the `accountName` by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if the Gears URL is `https://demo.us-1.evergage.com/`, then the account name is `demo`.        |
| `instance`       | Yes       | The Personalization instance identifier. You can find this value by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if the Gears URL is `https://demo.us-1.evergage.com/`, then the instance identifier is `us-1`. |
| `datasetId`      | Yes       | The name or identifier of the Personalization dataset you’re exporting account data from.                                                                                                                                                              |
| `filter`         | No        | Optional Segment name or ID                                                                                                                                                                                                                            |
| `start`          | No        | Optional start time in epoch milliseconds used for engagement statistics                                                                                                                                                                               |
| `end`            | No        | Optional end time in epoch milliseconds used for engagement statistics                                                                                                                                                                                 |
| `segmentationId` | No        | Optional segmentation identifier                                                                                                                                                                                                                       |
| `segmentId`      | No        | Optional segment identifier                                                                                                                                                                                                                            |
| `pageSize`       | No        | Number of records to return. Returns all records unless specified.                                                                                                                                                                                     |
| `page`           | No        | Page number of records to show, starting at zero for the first page. Starts at zero unless specified.                                                                                                                                                  |

### Authorization

`Authorization: Basic <base64-encoded-API-token>`

The Account Export API uses API tokens to authenticate requests. Your API token must be a strict Base64 encoding of your API Key ID and its API Secret Key, separated by a colon. You can use an existing API token if it has the required permissions. Alternatively, you can ask an account administrator to generate a new one from the Personalization UI. For more information on API tokens, see [Personalization API Tokens](https://help.salesforce.com/s/articleView?id=sf.mc_pers_api_tokens.htm) on Salesforce Help.

Alternatively, if you use [cURL](https://curl.se/docs/manpage.html) to interact with the API, you can send your API Key ID and its API Key Secret using the `-u "apiKeyId:apiKeySecret"` command-line option. cURL automatically converts the `apiKeyId:apiKeySecret` pair into a Base64-encoded string and adds the `Authorization: Basic <base64-encoded-API-token>` to the request header. For an example of how to pass your API credentials in a cURL request, refer to the [Example](#example) section in this article.

### Example

The following is an example GET request sent using cURL that retrieves account data in the JSON format from the specified Personalization dataset.

**note:** The following example request passes API credentials using the `-u` command-line option.

```bash
curl -u "apiKeyId:apiKeySecret" \
     "https://<accountName>.<instance>.evergage.com/api/dataset/<datasetId>/accounts.json"
```

The preceding example cURL request generates the following example response in the JSON format.

```json
[
  {
    "name": "Acme, Inc.",
    "engagementScore": 0.546,
    "engagementPercentChange": -0.138,
    "firstActivity": 1358640000000,
    "lastActivity": 1360195200000,
    "totalActions": 51,
    "accountStatus": "premium",
    "attributes": {},
    "accountName": "Acme, Inc.",
    "activeUsers": 3,
    "segments": []
  }
]
```

## See Also

- _Salesforce Help_: [Personalization API Tokens](https://help.salesforce.com/s/articleView?id=sf.mc_pers_api_tokens.htm)
