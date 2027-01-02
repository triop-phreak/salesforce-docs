---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7f7210a3453abf2e98db71ccf7c2bd178d9fdb5ce178e66f5ce8951c30660c5
title: Advanced Provider Search
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-advanced-provider-search.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-advanced-provider-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f170dc5fe8e8a95ef019274ff7993dc8e6efee8e70f681981d50a4c2588b5e58
products:
  - Life Sciences
---

# Advanced Provider Search

Facilitate three distinct types of account searches: Healthcare Provider (HCP), Healthcare Organization (HCO), and license-based searches. For HCP and HCO searches, the API processes fields from the account, healthcare provider, and contact point address entities.The license-based searches use fields from the business license entity.

## Resource


```nolang
/connect/life-sciences/commercial/advanced-provider-search
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/advanced-provider-search?externalSearch=true
                        
```

## Available Version

65.0

## HTTP Methods

POST

## Query Parameters for POST

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`external​Search`|Boolean|Indicates whether to perform the search on an external system (`true`) or not (`false`. By default, this value is set to `false` and an internal search is performed. This is a URL parameter, not part of the input representation.|Optional|

## Request Body for POST


```nolang
{
  "account": [
    {
      "field": "Name",
      "value": "Robert"
    },
    {
      "field": "AccountNumber",
      "value": "123456"
    }
  ],
  "healthcareProvider": [
    {
      "field": "Specialties",
      "value": "Robert"
    },
    {
      "field": "PhoneticName",
      "value": "Robrt"
    }
  ],
  "contactPointAddress": [
    {
      "field": "IsPrimary",
      "value": "false"
    },
    {
      "field": "CountryCode",
"value": "US"
    }
  ],
  "businessLicense": [
    {
      "field": "ComplianceScope",
      "value": "Address"
    },
    {
      "field": "LicenseNumber",
      "value": "123456"
    }
  ]
}

```

|Property Name|Type|Description|Required or Optional|
|-------------|----|-----------|--------------------|
|`account`|List\<String>|List of account fields and their corresponding search values. At least one field from either account or healthcare provider must be populated.|Optional|
|`business​License`|List\<String>|List of business license fields and their corresponding search values.|Optional|
|`contact​Point​Address`|List\<String>|List of contact point address fields and their corresponding search values.|Optional|
|`health​care​Provider`|List\<String>|List of healthcare provider fields and their corresponding search values. At least one field from either account or healthcare provider must be populated.|Optional|

## Response Body for POST

[Provider Search Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-provider-search.md)

