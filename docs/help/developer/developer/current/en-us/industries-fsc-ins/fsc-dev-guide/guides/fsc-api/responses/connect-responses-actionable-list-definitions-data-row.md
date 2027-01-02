---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 661f613ba4ee7461fe10f74bb4bd545fc6615903d78d015ca4798721a6d260c9
title: Actionable List Definitions Data Row
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-actionable-list-definitions-data-row.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definitions-data-row.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3592dfd0589851cf9950de78640f6f5df14e2be56058b11c1177dde922c6cc04
products:
  - Financial Services
---

# Actionable List Definitions Data Row

A single row in the actionable list definition records response.

## JSON Example


```nolang
{
  "rowData": {
    "Account.Id": "0015g00000ABC123",
    "Account.Name": "Acme Corp",
    "Account.AnnualRevenue": "5000000"
  }
}

```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`rowData`|Map|Column API names and their associated values in key-value pairs.|

