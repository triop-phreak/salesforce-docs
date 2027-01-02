---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03677b0b4c20cf279a9a6e965e1f671ff2e9820e29e5e931b7fa8221cd20502a
title: Tag Record Assignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-tag-record-assignmen.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-tag-record-assignmen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6d26b76bf5bc708eee88c1eb8c3332db052aa2c5392ac36a85de975fa181e94
products:
  - Industry Solutions
---

# Tag Record Assignment

Output representation of the assignment details.

- Example

  - :
    
    ```nolang
    {
       "recordId":"001i000001AWbWuabc",
       "objectName":"Account",
       "recordName":"Square Pizza"
    }
    ```

| Property Name  | Type   | Description                                                            | Filter Group and Version | Available Version |
| -------------- | ------ | ---------------------------------------------------------------------- | ------------------------ | ----------------- |
| `assignmentId` | String | The assignment ID of an Interest Tag and the Salesforce object record. | Small, 54.0              | 54.0              |
| `objectName`   | String | The name of the Salesforce object to which this record belongs.        | Small, 54.0              | 54.0              |
| `recordId`     | String | The ID of the Salesforce object record.                                | Small, 54.0              | 54.0              |
| `recordName`   | String | The name of the Salesforce object record.                              | Small, 54.0              | 54.0              |
