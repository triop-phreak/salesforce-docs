---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68736aa5bb670e4f475b1a92206cfcfd8816393d41b6774832142435c6819a1b
title: Insurance Quote (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/resources/connect-resources-insurance-quote.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80437cb9cc8a0c2da605204dd0f9a8f49544585f005eecbd8b16810004aaab85
products:
  - Insurance
---

# Insurance Quote (POST)

Generate a quote or quote-ready context in multiple ways. The API accepts user inputs, generates context, runs rules and pricing, prorates, and then returns a quote ID. The API can also use a context ID to run pricing and rules, update the context, and then return a quote ID. Alternatively, the API can accept user inputs, generate context, run rules and pricing, prorate, and then return only the context ID.

## Resource


```nolang
/connect/insurance/quotes
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/quotes
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Quote Post Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-quote-post-input.md)

## Response Body for POST

[Insurance Quote](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-quote-output.md)

