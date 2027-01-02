---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6936dc9cc7be7dcdf1e51b59ed1b89599a3cbcb5dc2a06d31796633de3ca50bc
title: Query Tags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-query-tags.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af1db9003dbdca8ba3737338cc9bbcca14273e6b492e9b193e26f8c649e7c83c
products:
  - Industry Solutions
---

# Query Tags

Output representation of query tags result.

- Sample Response

  - :
    
    ```nolang
    {
                    "tagValue": {
                        "Industry": {
                            "contextDataPathBuilder": {
                                "pathTokens": [
                                    "6ba44bdce01b138f7cfdf9c7ab414312bf76f4b75362e47adb6ab368714fb5bf",
                                    "001SB00000M9i21YAB"
                                ]
                            },
                            "dmlStatus": "CREATED",
                            "nodeLevelTag": false,
                            "tagPath": {
                                "pathTokens": []
    }
    ```

| Property Name            | Type                 | Description                                                             | Filter Group and Version | Available Version |
| ------------------------ | -------------------- | ----------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextDataPathBuilder` | Map\<String, Object> | Indicates whether the query operation is complete                       | Small, 59.0              | 59.0              |
| `pathTokens`             | String []            | List of paths indicating the tag data path.                             | Small, 59.0              | 59.0              |
| `dmlStatus`              | String               | DML status of the tag value.                                            | Small, 59.0              | 59.0              |
| `nodeLevelTag`           | Boolean              | Indicates if the tag is at the node level `true`) or not (`false`.      | Small, 59.0              | 59.0              |
| `tagPath`                | Map\<String, Object> | The path to the tag containing a list of paths indicating the tag path. | Small, 59.0              | 59.0              |
