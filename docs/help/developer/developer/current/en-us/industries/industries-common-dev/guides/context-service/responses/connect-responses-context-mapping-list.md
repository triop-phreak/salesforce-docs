---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cc3394bbb2c97880af2de377afca81ff2f9446ac03231383a1789c305c39f1b
title: Context Mapping List Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-mapping-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-mapping-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42f4ab88847614673c0f3c1b14eb91d2d2493f077e13eba84ee89399e924fae4
products:
  - Industry Solutions
---

# Context Mapping List Output

Output representation of a list of context mappings.

- Sample Response

  - :
    
    ```nolang
    {
      "contextMappingListId": "915c3ffc-65e6-47fd-b9c1-3fdfa92421c1",
      "contextMappings": [
        {
          "contextDefinitionVersionId": "11pxx0000004UcCAAU",
          "contextMappingId": "11jxx0000004LYBAA2",
          "contextNodeMappings": [],
          "description": "mappingDescription",
          "intents": [
            "ASSOCIATION",
            "HYDRATION",
            "PERSISTENCE",
            "TRANSLATION"
          ],
          "isDefault": false,
          "isInputMapped": false,
          "name": "mappingName"
        }
      ],
      "isSuccess": true
    }
    ```

| Property Name          | Type                                                             | Description                                                              | Filter Group and Version | Available Version |
| ---------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `contextMappingListId` | String                                                           | Unique ID of the context mapping list.                                   | Small, 59.0              | 59.0              |
| `contextMappings`      | [Context Mapping Output[]](connect-responses-context-mapping.md) | List of context mappings.                                                | Small, 59.0              | 59.0              |
| `isSuccess`            | Boolean                                                          | Indicates whether the operation is successful (`true`) or not (`false`). | Small, 59.0              | 59.0              |
