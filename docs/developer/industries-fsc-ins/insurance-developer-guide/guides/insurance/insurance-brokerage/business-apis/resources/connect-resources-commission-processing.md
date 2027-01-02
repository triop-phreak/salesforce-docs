---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a65f0037afb449c34f2a9ab37dffb9efba073f74e388717a5b0059ab0c6a13ee
title: Commission Processing (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-commission-processing.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-commission-processing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fae9c3b20231aa40707d71442fde50fc73a5cc1d3243e7b400356e788efa3ee7
products:
  - Insurance
---

# Commission Processing (POST)

Process commission statements in an asynchronous manner using a preconfigured batch job.

## Resource


```nolang
/connect/insurance/brokerage/commission/process
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/commission/process
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Commission Processing Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-commission-processing-input.md)

## Response Body for POST

[Insurance Commission Processing](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-commission-processing-output.md)

