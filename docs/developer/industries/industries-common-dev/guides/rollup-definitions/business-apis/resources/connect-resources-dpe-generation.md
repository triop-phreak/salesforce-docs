---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa8eaeba7193441893e5c96b06ed71478fc307fb92a496ca929b6e9b2994cabb
title: Record Aggregation DPE Definition Generation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/business-apis/resources/connect-resources-dpe-generation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-dpe-generation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f622de200e19c08b61d4ed22e09f52ca9d703e4bf39b343ae7ddf19c86aa7867
products:
  - Industry Solutions
---

# Record Aggregation DPE Definition Generation (POST)

Generate a Data Processing Engine (DPE) definition for the record aggregation definitions that you have configured. Run the DPE definition to aggregate records.

Generate a DPE definition for a record aggregation definition or for all the record aggregation definitions that you have configured.

After you generate a DPE definition, if you configure a new record aggregation definition, generate a DPE definition for all your record aggregation definitions. If you generate a DPE definition for only the new record aggregation definition, the request overwrites the definition that you generated before and doesn’t append to it.

The DPE definition is generated subject to the Data Processing Engine limits.

## Resource



```nolang
/connect/record-aggregation/dpe-generation
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/record-aggregation/dpe-generation
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

**See Also**

- [_Salesforce Help_: Data Processing Engine Limits](https://help.salesforce.com/s/articleView?id=ind.dpe_limits.htm&type=5)

## Request Body for POST

### JSON Example



```nolang
{
   "definitionId": "ALL"
}
```

### Properties

| Name           | Type   | Description                                                                                                                                                                      | Required or Optional | Available Version |
| -------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `definitionId` | String | ID of a record aggregation definition component.<br> To generate a Data Processing Engine definition for all the active record aggregation definition components, specify `ALL`. | Required             | 59.0              |

## Response Body for POST

[Data Processing Engine Definition List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-dpe-generation-output.md)
