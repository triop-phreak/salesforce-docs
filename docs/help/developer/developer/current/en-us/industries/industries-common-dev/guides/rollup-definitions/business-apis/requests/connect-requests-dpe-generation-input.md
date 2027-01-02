---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d07e1387cd7078a5348c6c7ac78c95c7c1eebe207f2c0c5695d17fae9cd53b20
title: Record Aggregation Definition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/business-apis/requests/connect-requests-dpe-generation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-dpe-generation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f540c60bf8610da1e59ee2d5ccf93525690e2fdd4cdb2a4506a3ee6ec33f7b9
products:
  - Industry Solutions
---

# Record Aggregation Definition Input

Input representation of a Record Aggregation Data Processing Engine definition generation request.

## JSON Example



```nolang
{
   "definitionId": "ALL"
}
```

## Properties

| Name           | Type   | Description                                                                                                                                                                      | Required or Optional | Available Version |
| -------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `definitionId` | String | ID of a record aggregation definition component.<br> To generate a Data Processing Engine definition for all the active record aggregation definition components, specify `ALL`. | Required             | 59.0              |
