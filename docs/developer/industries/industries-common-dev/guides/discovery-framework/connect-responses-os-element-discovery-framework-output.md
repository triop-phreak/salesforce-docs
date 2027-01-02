---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fb4930a21fe60edd963bbb0148e613e2719d1edff71395b0e7caf6498b0129c
title: Omniscript Element Discovery Framework Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-responses-os-element-discovery-framework-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-os-element-discovery-framework-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e79ea7ccdcb6b93de814f401fa5dc101b3aa48af51bdc349cd2476c037cfd34
products:
  - Industry Solutions
---

# Omniscript Element Discovery Framework Output

Output representation of the custom type details of the Omniscript elements for Discovery Framework.

## JSON Example



```nolang
      "discoveryFramework": {
       "questionText": "Can you provide more details about the transaction"
    }
```

## Properties

| Property Name             | Type   | Description                                                                                                                       | Filter Group and Version | Available Version |
| ------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `description`             | String | Description of the question for the Discovery Framework question type element.                                                    | Small, 63.0              | 63.0              |
| `displayTextCategory`     | String | The category of the display text when the data type is Text Block. This field valued is returned for Health Cloud customers only. | Small, 63.0              | 63.0              |
| `question​Category`       | String | Category of the question for the Discovery Framework question type element.                                                       | Small, 60.0              | 60.0              |
| `question​DataType`       | String | Data type of the question for the Discovery Framework question type element.                                                      | Small, 60.0              | 60.0              |
| `question​Developer​Name` | String | Developer name of the question for the Discovery Framework question type element.                                                 | Small, 60.0              | 60.0              |
| `question​Namespace`      | String | Namespace of the question for the Discovery Framework question type element.                                                      | Small, 60.0              | 60.0              |
| `question​Text`           | String | Text of the question for the Discovery Framework question type element.                                                           | Small, 60.0              | 60.0              |

**note:** When you receive a GET response, HTML replaces reserved characters with their corresponding entities. For example, "What's your address" will appear as "What\&\#39\;s your address."
