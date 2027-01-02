---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 278212703e0b7466811bf189a4791ed2a395c547893e390ddb245b46311b179b
title: Context Metadata Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-context-meta-data-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-meta-data-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d15f32d4611a93fce7de61ec0ad8801be147b950f1048f5b2de68530062577b3
products:
  - Industry Solutions
---

# Context Metadata Input

Input representation of context metadata.

## JSON Example



```nolang
{
  "metadata": {
    "contextDefinitionId": "11Oxx0000006VjNEAU",
    "mappingId": "11jxx0000004Q83AAE"
  }
}
```

## Properties

| Name                  | Type    | Description                                                                                    | Required or Optional | Available Version |
| --------------------- | ------- | ---------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextDefinitionId` | String  | The ID of the context definition to use for validating and creating the context record.        | Required             | 59.0              |
| `mappingId`           | String  | The ID of the context mapping to use for resolving the provided context data attributes.       | Required             | 59.0              |
| `taggedData`          | Boolean | Parameter to return tagged attribute names instead of raw names in the created context record. | Optional             | 59.0              |
