---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f1f94257c4babbb3b493d515ad32d48c046c4939d38e4fa7c14a63967d7d393
title: ContentValidationTaskResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/contentvalidationtaskresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/contentvalidationtaskresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b58c125a2802cc2895f4209587d29d9d3af261636d7a2f4c889373df4dfb253c
products:
  - Marketing Cloud Engagement
---
# ContentValidationTaskResult

An object that contains detailed results of content validation task.

This object is a response structure and isn’t queryable.

## Properties

| Name                  | Data Type | Description                                                                                                  |
| --------------------- | --------- | ------------------------------------------------------------------------------------------------------------ |
| `ErrorCode`           | Int       | Identifies the error of an API request via a numeric code.                                                   |
| `ID`                  | String    | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                   |
| `InteractionObjectID` | String    | Returns associated ID for activities within the asynchronous process of the overall conversation or program. |
| `OrdinalID`           | Int       | Defines position of object within an array of information.                                                   |
| `StatusCode`          | String    | Status of async API request.                                                                                 |
| `StatusMessage`       | String    | Describes the status of an API call.                                                                         |

## Related Items

- [ContentValidation object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/contentvalidation.md)
- [ContentValidationResult object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/contentvalidationresult.md)
