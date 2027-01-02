---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad8acab6ee3de00d6861d44086b3ddc2383dfa2172817cd557b3fa1b53c78b00
title: Record Rollup Result Row
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/business-apis/responses/connect-responses-record-rollup-result-row-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-rollup-result-row-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8aafda7b7e5501d49a16264edc9491a2fd8985973597915cc8247a99affd3de2
products:
  - Industry Solutions
---

# Record Rollup Result Row

Output representation of the consolidated view of the table row data.

## JSON Example



```nolang

  "rows": [
    {
      "rowData": {
        "Status": "Active",
        "Type": "Savings",
        "Id": "0c7xx000000006TAAQ",
        "FinancialAccountNumber": "*********0001",
        "Name": "John Doe",
        "Case__c": {
          "Id": "Some ID",
          "CaseNumber": "000001"
        }
      }
    }
  ]
```

## Properties

| Property Name | Type                 | Description                                                                                           | Filter Group and Version | Available Version |
| ------------- | -------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `rowData`     | Map\<String, Object> | Map of key-value pairs, where key represents the field API name and value represents the field value. | Small, 61.0              | 61.0              |
