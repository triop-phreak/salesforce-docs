---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94b8acfdc43af86d144095819a297e9d85a3bb87bfec43ec9792764bc7a1a6d5
title: Provider Search
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-ls-provider-search.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-ls-provider-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ca5ff8f17fa64faf59ce94842469410a856ecec757b3c9f3add45377d6bbb92
products:
  - Life Sciences
---

# Provider Search

Search for Healthcare providers and accounts based on a free-text input, either from internal Salesforce data or an external system. This API returns account information, including healthcare providers and matching contact point addresses.

## Resource


```nolang
/connect/life-sciences/commercial/provider-search
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/provider-search?externalSearch=true

```

## Available Version

65.0

## HTTP Methods

POST

## Query Parameters for POST

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`external​Search`|Boolean|Indicates whether to perform the search on an external system (`true`) or not (`false`. By default, this value is set to `false` and an internal search is performed.|Optional|

## Request Body for POST


```nolang
{
  "searchInput": "Acme.Corp Dermatology",
  "countryCodes": [
    "US",
    "IN"
  ]
}
```

|Name|Type|Description|Required|
|----|----|-----------|--------|
|`search​Input`|String|Free-text input to search for accounts.|Required|
|`country​Codes`|List\<String>|List of country codes to restrict the search to.|Required|

## Response Body for POST

[Provider Search Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-provider-search.md)

