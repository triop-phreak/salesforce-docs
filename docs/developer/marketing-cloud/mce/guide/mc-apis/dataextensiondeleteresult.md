---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b829b58392a47aada02b2f93c52ef48ce37151b30e9c45f381132c7120fb425
title: DataExtensionDeleteResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/dataextensiondeleteresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dataextensiondeleteresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bfd99af7bfa5e831f58d4a4f6df337bfd74194260c79ec6abfcbd8b7ea322b4
products:
  - Marketing Cloud Engagement
---
# DataExtensionDeleteResult

An object that provides error messages related to an attempt to delete information in a data extension. Only primary key errors use this object to return information.

This object is a response structure and isn’t queryable.

## Properties

| Name                | Data Type                                                    | Description                                                                                                                                                                                                  |
| ------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ConversationID`    | String                                                       | Unique ID of initial async API call. All requests that are processed as a single unit have the same ConversationID.                                                                                          |
| `ErrorCode`         | Int                                                          | Identifies the error of an API request via a numeric code.                                                                                                                                                   |
| `ErrorMessage`      | String                                                       | Contains a human-readable detailed message that provides more information about the error. For example, this string can contain an error message when the specified row wasn’t be found in a data extension. |
| `KeyErrors`         | Array of [DataExtensionError](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dataextensionerror.md) objects | Specifies errors associated with primary keys during operations involving data extensions. For example, this array can contain errors related to using the wrong characters in a field.                      |
| `Object`            | [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) object                             | Specifies definition of object.                                                                                                                                                                              |
| `OrdinalID`         | Int                                                          | Defines position of object within an array of information.                                                                                                                                                   |
| `OverallStatusCode` | String                                                       | Represents overall status of conversation via async API.                                                                                                                                                     |
| `RequestID`         | String                                                       | Unique ID of initial async API call.                                                                                                                                                                         |
| `RequestType`       | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object                         | Defines request as synchronous or asynchronous API.                                                                                                                                                          |
| `ResultDetailXML`   | String                                                       | Contains details of operation result in XML format.                                                                                                                                                          |
| `ResultType`        | String                                                       | Defines result as coming from synchronous or asynchronous API.                                                                                                                                               |
| `StatusCode`        | String                                                       | Status of async API request.                                                                                                                                                                                 |
| `StatusMessage`     | String                                                       | Describes the status of an API call.                                                                                                                                                                         |

## Related Items

- [Delete method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/delete.md)
- [DataExtension object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dataextension.md)
