---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d4e9eafe2319e25625efa492f0582bf47e5c579b2b0a06044b05be968eb1a61
title: Data Mapper Execution Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-data-mapper-execution-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-data-mapper-execution-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f81a2637769a2a2d2cc8234e4a1b3db8a321fdcad6a10102b4713d7f143144a1
products:
  - Industry Solutions
---

# Data Mapper Execution Input

Input representation of the execution details of a data mapper.

## JSON Example



```nolang
{
  "dataMapperInput": {
    "inputs": [
      {
        "Name": "Get Account Details"
      }
    ]
  },
  "inputType": "JSON",
  "options": {
    "ignoreCache": false
  }
}
```

## Properties

| Name              | Type                                                                                 | Description                                                         | Required or Optional | Available Version |
| ----------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------- | -------------------- | ----------------- |
| `dataMapperInput` | [Data Mapper Execute Input Data](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-data-mapper-execute-input-data.md) | Details for executing the data mapper.                              | Required             | 64.0              |
| `inputType`       | String                                                                               | Type of data mapper input. For example, JSON, XML, or custom class. | Required             | 64.0              |
| `options`         | [Data Mapper Execution Options](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-data-mapper-execution-options.md)   | Optional parameters to refine the data mapper execution.            | Optional             | 64.0              |
