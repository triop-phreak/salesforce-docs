---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e99574b92bb557131ca2bd7cb8017e31efd681ceee959c512a170a562960328
title: ResultItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/resultitem.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/resultitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7e110cfb91050919c7b080ad65cefa297177a1bc753588508293d48fcf6bd83
products:
  - Marketing Cloud Engagement
---
# ResultItem

Contains the results of an asynchronous API call. When calling the asynchronous API, a `ResultItem` contains no objects until that request is picked up from the asynchronous queue. The amount of time a call remains in the queue depends on the current system load.

## Properties

| Name                | Data Type                                      | Description                                                                                                                               |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Client`            | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md)                        | Specifies the account ownership and context of an object.                                                                                 |
| `ConversationID`    | String                                         | Unique ID of initial async API call. All requests that are processed as a single unit have the same ConversationID.                       |
| `CorrelationID`     | String                                         | Identifies correlation of objects across several requests.                                                                                |
| `CreatedDate`       | DateTime                                       | The date and time when the object was created.                                                                                            |
| `CustomerKey`       | String                                         | User-supplied unique identifier for an object within an object type. This property corresponds to the external key assigned to an object. |
| `ErrorCode`         | Int                                            | Identifies the error of an API request via a numeric code.                                                                                |
| `ID`                | Int                                            | Read-only identifier for an object. Some objects use the ObjectID property as a unique ID.                                                |
| `ModifiedDate`      | DateTime                                       | The date and time when the object was last modified.                                                                                      |
| `ObjectID`          | String                                         | System-controlled, read-only text string identifier for object.                                                                           |
| `ObjectState`       | String                                         | Not used.                                                                                                                                 |
| `OrdinalID`         | Int                                            | Defines position of object within an array of information.                                                                                |
| `Owner`             | [Owner](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.md)                              | Describes account ownership of subscriber in an on-your-behalf account.                                                                   |
| `PartnerKey`        | String                                         | Unique identifier provided by partner for an object. This property is accessible only via API.                                            |
| `PartnerProperties` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | A collection of metadata supplied by the client and stored by the system. These properties are accessible only via API.                   |
| `RequestID`         | String                                         | Unique ID of initial async API call.                                                                                                      |
| `RequestObjectType` | String                                         | Defines type of the Request object, such as email or triggered send.                                                                      |
| `RequestType`       | [RequestType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.md)                  | Defines request as synchronous or asynchronous API.                                                                                       |
| `StatusCode`        | String                                         | Status of async API request.                                                                                                              |
| `StatusMessage`     | String                                         | Describes the status of an API call.                                                                                                      |

## Sample SOAP Envelope

```
<Body xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
        <RetrieveRequest>
            <ObjectType>ResultItem</ObjectType>
            <Properties>RequestType</Properties>
            <Filter xmlns:q1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="q1:SimpleFilterPart">
                <Property>RequestID</Property>
                <SimpleOperator>equals</SimpleOperator>
                <Value>69b55db2-c71d-4886-b127-f789c4efe3b7</Value>
            </Filter>
        </RetrieveRequest>
    </RetrieveRequestMsg>
</body>
```

## Related Items

- [Supported Operations for Objects and Methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/supported_operations_for_objects_and_methods.md)
