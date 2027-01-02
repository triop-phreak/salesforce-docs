---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2707a5c9349d199f51c12c677ea8cda4a9cf7b9f98a79b7ece09df82a00e637
title: DataExtensionCreateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/dataextensioncreateresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dataextensioncreateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 513a93a81728c50d718fcc6ea1de5318f75e5f8f9a60e4f8a6a5ad65efcd996a
products:
  - Marketing Cloud Engagement
---
# DataExtensionCreateResult

The DataExtensionCreateResult object provides error messages related to an attempt to create a data extension. The object provides one error message for every error in the process, as opposed to just the first error encountered.

This object is a response structure and isn’t queryable.

## Properties

| Name                 | Data Type                                                    | Description                                                                                                                                                                                                 |
| -------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ConversationID`     | String                                                       | Unique ID of initial async API call. All requests that are processed as a single unit have the same ConversationID.                                                                                         |
| `CreateResults`      | Array of [CreateResult](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/createresult.md) objects             | Not used.                                                                                                                                                                                                   |
| `ErrorCode`          | Int                                                          | Identifies the error of an API request via a numeric code.                                                                                                                                                  |
| `ErrorMessage`       | String                                                       | Contains a human-readable detailed message that provides more information about an error. For example, this string can contain an error message when the specified row wasn’t be found in a data extension. |
| `KeyErrors`          | Array of [DataExtensionError](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dataextensionerror.md) objects | Specifies errors associated with primary keys during operations involving data extensions. For example, this array can contain errors related to using the wrong characters in a field.                     |
| `NewID`              | Int                                                          | System identifier for new object. The API returns this property after creating a new object.                                                                                                                |
| `NewObjectID`        | String                                                       | System identifier for new object. The application provides this ID after a new object is created.                                                                                                           |
| `Object`             | [APIObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiobject.md) object                             | Specifies definition of object.                                                                                                                                                                             |
| `OrdinalID`          | Int                                                          | Defines position of object within an array of information.                                                                                                                                                  |
| `OverallStatusCode`  | String                                                       | Represents overall status of conversation via async API.                                                                                                                                                    |
| `ParentPropertyName` | String                                                       | Identifies parent node of property; populated in nested Create results. Deprecated.                                                                                                                         |
| `PartnerKey`         | String                                                       | Unique identifier provided by partner for an object. This property is accessible only via API.                                                                                                              |
| `RequestID`          | String                                                       | Unique ID of initial async API call.                                                                                                                                                                        |
| `RequestType`        | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md) object                         | Defines request as synchronous or asynchronous API.                                                                                                                                                         |
| `ResultDetailXML`    | String                                                       | Contains details of operation result in XML format.                                                                                                                                                         |
| `ResultType`         | String                                                       | Defines result as coming from synchronous or asynchronous API.                                                                                                                                              |
| `StatusCode`         | String                                                       | Status of async API request.                                                                                                                                                                                |
| `StatusMessage`      | String                                                       | Describes the status of an API call.                                                                                                                                                                        |
| `ValueErrors`        | Array of [DataExtensionError](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dataextensionerror.md) objects | Specifies errors associated with field values during operations involving data extensions. This property includes errors involving field values, such as using the wrong characters in the field.           |

## Related Items

- [Create method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/create.md)
- [DataExtension object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dataextension.md)
