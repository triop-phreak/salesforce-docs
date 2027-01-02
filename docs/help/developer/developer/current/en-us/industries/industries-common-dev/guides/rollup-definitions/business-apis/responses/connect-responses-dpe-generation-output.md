---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 021458f7f7147f82ab42000286ddf97d712ae920c7a8e4c3c6cf9694e4736321
title: Data Processing Engine Definition List Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/business-apis/responses/connect-responses-dpe-generation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-dpe-generation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92ad19dff0808c82d43e326bfb0308f1a5731ce3f8647248d7bdf5ad95165089
products:
  - Industry Solutions
---

# Data Processing Engine Definition List Output

Output representation of a Record Aggregation Data Processing Engine definition generation request.

## JSON Example



```nolang
{
  "code": "200",
  "dpeIds": [
    "9N1SB00000006IL0AY"
  ],
  "isSuccess": true,
  "message": "DPE Generated Successfully"
}
```

## Properties

| Property Name | Type     | Description                                                                                     | Filter Group and Version | Available Version |
| ------------- | -------- | ----------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `code`        | String   | Status code of the request.                                                                     | Small, 59.0              | 59.0              |
| `dpeIds`      | String[] | List of Data Processing Engine definition IDs.                                                  | Small, 59.0              | 59.0              |
| `isSuccess`   | Boolean  | Indicates whether the Data Processing Engine definition is generated (`true`) or not (`false`). | Small, 59.0              | 59.0              |
| `message`     | String   | Indicates whether the generation of the Data Processing Engine definition succeeded or failed.  | Small, 59.0              | 59.0              |
