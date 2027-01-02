---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09ecc34082de27aec0f5a8accdf38e9ea6d242fe5ca1710f53b4631add93daba
title: Node Path and Tag Values Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-node-path-and-tag-values.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-node-path-and-tag-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4180e7a562c234faac0c5f0864da101ddd20fe0f725aec25cca407c61fae9806
products:
  - Industry Solutions
---

# Node Path and Tag Values Input

Input representation of the node path which needs to update with tag details.

## JSON Example



```nolang
{
            "nodePath": {
                "dataPath": [
                    "001xx000003GbQSAA0"
                ]
            },
            "tagValues": [
                {
                    "tagName": "Name",
                    "tagValue": "updatedAccount"
                },
                {
                    "tagName": "City",
                    "tagValue": "Bangalore"
                }
            ]
        }
```

## Properties

| Name        | Type                                                                               | Description                                       | Required or Optional | Available Version |
| ----------- | ---------------------------------------------------------------------------------- | ------------------------------------------------- | -------------------- | ----------------- |
| `nodePath`  | String                                                                             | Path of Context Data Record.                      | Required             | 63.0              |
| `tagValues` | [List\<Context​TagValueInput​Representation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-tag-values-input.md) | List of Tag Names to be updated and their values. | Required             | 63.0              |
