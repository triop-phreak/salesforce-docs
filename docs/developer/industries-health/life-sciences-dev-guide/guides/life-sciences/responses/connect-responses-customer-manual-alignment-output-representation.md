---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f0b34386a33849e53dbb2975714b075a896386e294bb480aa22ddcc708ab09c
title: Account Manual Alignment Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-customer-manual-alignment-output-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-customer-manual-alignment-output-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b712111492fdadf20636ffc173abc2d5e247579c658be87e1a097a866675bc8
products:
  - Life Sciences
---

# Account Manual Alignment Output

Represents the output for the request to align customer account manually.

## Properties

|Property Name|Type|Description|fILTER Group and Version|Available version|
|-------------|----|-----------|------------------------|-----------------|
|`succ​ess`|Boolean|Indicates if the API request was successful (`true`) or not (`false`).|Small, 65.0|65.0|
|`mess​age`|String|Message related to the API request, which can help in case of failure.|Small, 65.0|65.0|
|`code`|String|HTTP status code for the API response.|Small, 65.0|65.0|
|`res​ponse`|Map\<String, Object>|Map that holds the account and territory data.|Small, 65.0|65.0|

## Example


```nolang
{
  "success": true,
  "message": "",
  "code": "200",
  "response": {
    "ProviderAcctTerritoryInfo": [
      {
        "attributes": {
          "type": "ProviderAcctTerritoryInfo",
          "url": "/services/data/v65.0/sobjects/ProviderAcctTerritoryInfo/1GxxM000001G5hxxAC"
        },
        "Id": "1GxxM000001G5hxxAC",
        "Name": "PATI-000000008",
        "AccountId": "00xxM00000FyWOxxAV",
        "Territory2Id": "OxxSM0000028E4xxAE"
      }
    ]
  }
}
```

