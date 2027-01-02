---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a42b7663349451d0d6d1063a5601af882f3f6d9346a8977049c8df067726a57
title: Context Mappings Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-context-mappings-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-mappings-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 596f2c5a0377c8876c724b7dea47e03cc90a798774d0abbec7bd700457e6cf7a
products:
  - Industry Solutions
---

# Context Mappings Input

Input representation of context mapping.

## JSON Example



```nolang
{
  "contextMappings": [
    {
      "name": "ExampleMapping",
      "description": "Example Mapping Description",
      "isDefault": true,
      "intents": [
        "ASSOCIATION",
        "HYDRATION",
        "PERSISTENCE",
        "TRANSLATION"
      ]
    }
  ],
  "generateInputMappings": false,
  "generateSObjectMappings": false
}
```

## Properties

| Name                  | Type                          | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Required or Optional | Available Version |
| --------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextMappingId`    | String                        | ID of this context mapping. Required for update.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Required             | 59.0              |
| `contextNodeMappings` | Context Node Mappings Input[] | List of context node mappings.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Optional             | 59.0              |
| `description`         | String                        | Description of context mapping.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Optional             | 59.0              |
| `isDefault`           | Boolean                       | Indicates whether to make a default mapping for the context definition (`true`) or not (`false`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Optional             | 59.0              |
| `intents`             | List\<String>                 | Purpose that's used to identify the type of required context mapping.<br>Valid values are:<br><ul><li>`HYDRATION`—To load cache from a data source.</li><li>`PERSISTENCE`—To load the sink objects from cache. Sink objects are the final destinations for the processed data.</li><li>`ASSOCIATION`—To create a mapping without validating database relationships, attaching context structure nodes and their attributes with data source nodes and their attributes.</li><li>`TRANSLATION`—To transform the data loaded in the cache to another representation defined by the mapping.</li></ul> | Optional             | 61.0              |
| `name`                | String                        | Name of the context mapping.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Required             | 59.0              |
