---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb6142339b33d86f29be2ece3e18174beaed18d0a660549d4a3586ee38b8c603
title: Lookup Table Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-lookup-table-details.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-lookup-table-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e057bcbf8402a68fe43402fc1121e225509097bbd3f9e0b9cc0f3858e5aa53e
products:
  - Industry Solutions
---

# Lookup Table Details

Output representation of the basic details of a lookup table.

## JSON Example



```nolang

  "lookupTables":[{
    "apiName":"DM_1",
    "id":"0lIxx0000000001EAA",
    "lookupTableDefinitionId":"9QNxx0000004C92GAE",
    "lookupTableType":"DecisionMatrix",
    "name":"DM_1"
  },
  {
    "apiName":"DT_2",
    "id":"0lIxx000000003FEAQ",
    "lookupTableDefinitionId":"0lDxx000000001dEAA",
    "lookupTableType":"DecisionTable",
    "name":"DT_2"
  }]
```

## Properties

| Property Name              | Type   | Description                                                          | Filter Group and Version | Available Version |
| -------------------------- | ------ | -------------------------------------------------------------------- | ------------------------ | ----------------- |
| `apiName`                  | String | Unique developer name of the Decision Table or Decision Matrix.      | Small, 59.0              | 59.0              |
| `id`                       | String | ID of the lookup table record.                                       | Small, 59.0              | 59.0              |
| `lookupTable​DefinitionId` | String | ID of the Decision Table or Decision Matrix record.                  | Small, 59.0              | 59.0              |
| `lookupTable​Type`         | String | Type of the lookup table, such as Decision Table or Decision Matrix. | Small, 59.0              | 59.0              |
| `name`                     | String | Name of the Decision Table or Decision Matrix.                       | Small, 59.0              | 59.0              |
