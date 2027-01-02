---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09b5b2b04e50aaaa4944a492824133782af12993b24b28565dd9dc96c08726fe
title: Context Node List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-node-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-node-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f88def67379bc193365af93926d61551bf1a679628b98318b6e6d891265a3f6
products:
  - Industry Solutions
---

# Context Node List

Output representation of the list of context nodes.

## JSON Example



```nolang
{
  "contextNodeListId": "ebaf2554-88f2-4cb2-8418-cd3c250a9535",
  "contextNodes": [
    {
      "attributes": [
        {
          "attributeTags": [],
          "contextAttributeId": "11nxx000001hJm5AAE",
          "dataType": "REFERENCE",
          "domainSet": "Contact_AccountSibRef",
          "fieldType": "INPUT",
          "isKey": false,
          "isValue": false,
          "name": "ParentReference",
          "parentNodeId": "11oxx000001G3xEAAS"
        }
      ],
      "canonicalNodeId": "11oxx000001G1CGAA0",
      "childNodes": [],
      "contextDefinitionVersionId": "11pxx0000004UvYAAU",
      "contextNodeId": "11oxx000001G3xEAAS",
      "displayName": "Mobile_Contact_AccountSibRef",
      "isTransposable": false,
      "name": "Mobile_Contact_AccountSibRef",
      "parentNodeId": "11oxx000001G1AeAAK",
      "tags": []
    }
  ],
  "isSuccess": true
}
```

## Properties

| Property Name        | Type                                                 | Description                                                                                         | Filter Group and Version | Available Version |
| -------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextNode​ListId` | String                                               | Unique ID of the context node list, which is required for Salesforce Lightning Design System (LDS). | Small, 59.0              | 59.0              |
| `contextNodes`       | [Context Node []](connect-responses-context-node.md) | List of context nodes.                                                                              | Small, 59.0              | 59.0              |
| `isSuccess`          | Boolean                                              | Indicates whether the operation is successful (`true`) or not (`false`).                            | Small, 59.0              | 59.0              |
