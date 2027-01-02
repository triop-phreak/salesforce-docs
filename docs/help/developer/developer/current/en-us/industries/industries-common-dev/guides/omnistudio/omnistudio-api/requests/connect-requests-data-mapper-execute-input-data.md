---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 222b09e4093e7d1b51e7313f59fe3c5654bc15910767c66fe79af09d8d7a3508
title: Data Mapper Execute Input Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-data-mapper-execute-input-data.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-data-mapper-execute-input-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9407cd61a6e5ca0ecd67af1e7b96cd14c5aea72053d35983d66501c5c811f686
products:
  - Industry Solutions
---

# Data Mapper Execute Input Data

Input representation of the list of custom data for the execution of the data mapper.

## JSON Example



```nolang
{
  "inputs": [
    {
      "Name": "Get Account Details"
    }
  ]
}
```

## Properties

| Name     | Type     | Description                                                   | Required or Optional | Available Version |
| -------- | -------- | ------------------------------------------------------------- | -------------------- | ----------------- |
| `inputs` | String[] | List of configuration details for executing the data mappers. | Required             | 64.0              |
