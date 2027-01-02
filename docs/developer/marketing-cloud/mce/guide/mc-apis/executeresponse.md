---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6ff4ced7d1c21d8afac8cf1d681c5dde57bf77e1d2fd7890097763c3da3f289
title: ExecuteResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/executeresponse.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/executeresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62e93d981aa7f7566cf22f4684d0b163b0ad99fffbb0f16b985ac5a1b5b4ffa7
products:
  - Marketing Cloud Engagement
---
# ExecuteResponse

An object that contains responses returned by the API for execute calls.

## Properties

| Name            | Data Type                                      | Description                                                            |
| --------------- | ---------------------------------------------- | ---------------------------------------------------------------------- |
| `ErrorCode`     | Int                                            | Identifies the error of an API request via a numeric code.             |
| `OrdinalID`     | Int                                            | Defines position of object within an array of information.             |
| `Results`       | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | Contains the combination of names and values for the returned results. |
| `StatusCode`    | String                                         | Status of async API request.                                           |
| `StatusMessage` | String                                         | Describes the status of an API call.                                   |

## Related Items

- [Retrieve the Email Folder Hierarchy](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_the_email_folder_hierarchy.md)
