---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4384cb146c09ea7b333dfaf7a3245694234b0c74c7408ecacae115a506208531
title: Context Attributes Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-context-attributes-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-attributes-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43b1243b3b15a2d0bab3f4acd3c9bd904778451842264e60470eafdf429b12b1
products:
  - Industry Solutions
---

# Context Attributes Input

Input representation of context attribute.

## JSON Example



```nolang
{
    "contextAttributes": [
        {
            "dataType": "STRING",
            "fieldType": "INPUT",
            "name": "Attribute_5",
            "tags": {
                "contextTags": [
                    {
                        "name": "Attribute_5_Tag"
                    }
                ]
            }
        },
        {
            "dataType": "NUMBER",
            "fieldType": "OUTPUT",
            "name": "Attribute_6"
        }
    ]
}
```

## Properties

| Name                 | Type                                                         | Description                                                              | Required or Optional | Available Version |
| -------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------ | -------------------- | ----------------- |
| `contextAttributeId` | String                                                       | ID of the attribute.                                                     | Required             | 59.0              |
| `dataType`           | String                                                       | Data type of the attribute.                                              | Required             | 59.0              |
| `domainSet`          | String                                                       | Comma separated node names referenced by this attribute.                 | Optional             | 59.0              |
| `fieldType`          | String                                                       | Field type of the attribute.                                             | Required             | 59.0              |
| `isKey`              | Boolean                                                      | Specifies if it used for transposable feature (`true`) or not (`false`). | Optional             | 59.0              |
| `isValue`            | Boolean                                                      | Specifies if it used for transposable feature (`true`) or not (`false`). | Optional             | 59.0              |
| `name`               | String                                                       | Name of the attribute.                                                   | Required             | 59.0              |
| `tags`               | [Context Tag Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-tag-input.md)[] | List of tags for the attribute.                                          | Optional             | 59.0              |
