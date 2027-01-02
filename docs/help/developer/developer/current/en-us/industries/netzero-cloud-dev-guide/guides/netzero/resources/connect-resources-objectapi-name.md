---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85d320ca5b8c426d06116385087d27341f58ed228de9d847bc4a88d8edcc13eb
title: Object API Name
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resources-objectapi-name.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resources-objectapi-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce95673c739fe70bcee4e52130c9aa76d1d9144cac6f27bd7ef51bbee59bb953
products:
  - Net Zero
---

# Object API Name

Retrieve information of an object in JSON format, which can be used further to create a CSV template for uploading data.

## Resource


```nolang
/connect/industries/csv-data-template/${objectApiName}
```

## Resource Example


```nolang
/connect/industries/csv-data-template/DisclsReportingPeriod
```

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for GET

[Object CSV Data Template](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-object-csv-data-template.md)

