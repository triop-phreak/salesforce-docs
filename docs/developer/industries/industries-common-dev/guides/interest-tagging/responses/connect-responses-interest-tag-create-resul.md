---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77e092dccc907839291edf91b5c91a980e76c4170b0ce5e37a171b86ad200e59
title: Interest Tag Create Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-interest-tag-create-resul.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-interest-tag-create-resul.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f65a97f9d5c7d67fe54ab4b7607da2b926d5152c4ab3d7b3d737deb22077196f
products:
  - Industry Solutions
---

# Interest Tag Create Result

Result of the Interest Tags create request.

## JSON Example



```nolang
{
  "results" : [
   {
    "isCreated" : true,
    "isSuccess" : true,
    "tagId" : "0qOxx0000004DJcEAM"
  },
 {
    "isCreated" : true,
    "isSuccess" : true,
    "tagId" : "0qOxx0000004DbscEAM"
  }
]
}
```

## Properties

| Property Name | Type    | Description                                                                          | Filter Group and Version | Available Version |
| ------------- | ------- | ------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `error`       | String  | The error code and message, if the create request failed.                            | Small, 54.0              | 54.0              |
| `isCreated`   | Boolean | Indicates whether Interest Tags were successfully created (`true`) or not (`false`). | Small, 54.0              | 54.0              |
| `isSuccess`   | Boolean | Indicates whether the create request was successful (`true`) or not (`false`).       | Small, 54.0              | 54.0              |
| `tagId`       | String  | The ID of Interest Tags that were created.                                           | Small, 54.0              | 54.0              |
