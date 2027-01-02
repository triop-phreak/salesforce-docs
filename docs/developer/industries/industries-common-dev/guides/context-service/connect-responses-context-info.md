---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70013ff661e86aff371a2ee8af84054ba4b15b569231a0386ed28fc235c5fe68
title: Context Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-responses-context-info.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb84dac2e9be6a8c973ed4c3533a2f4d02792dfeddab996e162e7b8f71c7a635
products:
  - Industry Solutions
---

# Context Information

Output representation containing detailed information about a context.

- Sample Response

  - :
    
    ```nolang
    {
      "childBusinessObjectTypes": [
        "Order"
      ],
      "contextDefinitionId": "11Oxx0000006VjNEAU",
      "contextId": "3729ed60-d16d-41b8-8951-9ad4f6407ad2",
      "contextMappingId": "11jxx0000004Q83AAE",
      "isSuccess": true
    }
    ```

| Property Name              | Type     | Description                                                             | Filter Group and Version | Available Version |
| -------------------------- | -------- | ----------------------------------------------------------------------- | ------------------------ | ----------------- |
| `childBusinessObjectTypes` | String[] | List of associated child business object types.                         | Small, 59.0              | 59.0              |
| `contextDefinitionId`      | String   | ID of the context definition record.                                    | Small, 59.0              | 59.0              |
| `contextId`                | String   | Unique ID of the context.                                               | Small, 59.0              | 59.0              |
| `contextMappingId`         | String   | Identifier for the context's mapping structure.                         | Small, 59.0              | 59.0              |
| `isSuccess`                | Boolean  | Indicates whether the request was successful (`true`) or not (`false`). | Small, 59.0              | 59.0              |
