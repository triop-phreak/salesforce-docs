---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3da2ac3135ec0eb1de56cf223b044e520eeee67f69b4bab216b08bc661e2abd8
title: Consent (REST API)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/references/generated-api-specs/mc-rest-consent.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-rest-consent
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ea034cc99bc3c5f7eaee7b3c058651f20a3bab9c222ce63e450ecabe3743830
products:
  - Marketing Cloud Next
---
Consent (REST API)

# Consent (REST API)

Use Consent Management API in Marketing Cloud Next to create, retrieve, update, and delete customer consent records.

| Supported Use Case | HTTP Verb | URI |
| --- | --- | --- |
| Create consent records | [POST](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-rest-consent?meta=createConsentRecords) | /api/v1/consents |
| Retrieve consent records | [GET](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-rest-consent?meta=getConsentRecords) | /api/v1/consents |
| Update consent records | [PATCH](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-rest-consent?meta=updateConsentRecords) | /api/v1/consents |
| Delete consent records | [DELETE](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-rest-consent?meta=deleteConsentRecords) | /api/v1/consents |

**Version:** v68.0

## Servers

*   `https://api.salesforce.com`
    *   `subdomain (default None) The unique API subdomain for your Salesforce org.`

## Operations

### GET Retrieve consent records.

`GET /platform/messaging/consent/v1/consents`

Operation ID: `getConsentRecords`.

Retrieves consent records for one or more contact point values.

Supply up to 200 `contactPointValues` per request in a comma-separated list. If you specify more than 200 values, the API returns an HTTP 400 response.

Optionally include the `csctIds` property with one subscription ID. When you provide this property, the API applies the subscription ID across all provided contact point values and returns the result. If your request doesn't include `csctIds`, the API retrieves the channel-level consent for each contact point value. If `csctIds` contains more than one ID, the API rejects the request and returns an HTTP 400 response.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to REST API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `contactPointValues` (query, string, required) A comma-separated list of up to 200 email addresses, phone numbers, or a combination of both.
*   `channelType` (query, ConsentChannelType, required)
*   `csctIds` (query, string) An optional communication subscription consent type (CSCT) ID. When supplied, the API supplies the same `csctId` to every `contactPointValue` in the request. The API rejects requests that include more than one `csctId` value, returning an HTTP 400 response.

#### Responses

*   **200** A list of consent records that match the query parameters.
    
    Media type: `application/json`. Schema: `array of PublicConsentGetResponse`.
    
    Array of `PublicConsentGetResponse`.
    
    _Example_
    
    ```
    [
      {
        "contactPointValue": "dcunningham@example.com",
        "consent": "OPT_IN",
        "channelType": "EMAIL",
        "csctId": "0eBWs0000001HmnMAE",
        "messagingChannelConsent": "OPT_IN",
        "messagingSubscriptionConsent": "OPT_IN"
      }
    ]
    ```
    
*   **400** The request contains errors and can't be processed. Verify the request format and parameter values and try again.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: BadRequest_ Bad Request
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104526Z",
      "status": 400,
      "message": "An error occurred while processing the request.",
      "path": "/api/v1/consents"
    }
    ```
    
*   **401** Authentication credentials are missing or invalid. Verify the supplied credentials.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: Unauthorized_ Unauthorized
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104526Z",
      "status": 401,
      "message": "The request lacks valid authentication credentials for the given resource.",
      "path": "/api/v1/consents"
    }
    ```
    
*   **500** An internal error occurred while processing the request.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: InternalServerError_ Internal Server Error
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104Z",
      "status": 500,
      "message": "An internal error occurred on the server while processing the request.",
      "path": "/api/v1/consents"
    }
    ```
    

### POST Create channel-level or subscription-level consent records.

`POST /platform/messaging/consent/v1/consents`

Operation ID: `createConsentRecords`.

Create up to 200 consent records per request.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to REST API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    

#### Request body (required)

Request payload for creating one or more channel-level or subscription-level consent records.

Media type: `application/json`. Schema: `PublicConsentCreateRequest`.

_Example_

```
{
  "records": [
    {
      "contactPointValue": "dcunningham@example.com",
      "channelType": "EMAIL",
      "consent": "OPT_IN",
      "csctId": "0eBWs0000001HmnMAE",
      "consentLevel": "SUBSCRIPTION",
      "capturedSource": "Web Registration",
      "capturedSourceType": "Web",
      "consentCapturedDateTime": "2023-08-05T14:15:22Z"
    }
  ]
}
```

#### Responses

*   **201** Indicates that a POST or PATCH consent operation was accepted. The response aggregates the numbers of successful and failed updates across the entire request.
    
    Media type: `application/json`. Schema: `PublicConsentMutationResponse`.
    
    _Example_
    
    ```
    {
      "totalProcessed": 42,
      "succeeded": 40,
      "failed": 2,
      "errors": [
        {
          "index": 0,
          "contactPointValue": "dcunningham@example.com",
          "error": ""
        },
        {
          "index": 29,
          "contactPointValue": "fkhang@example.com",
          "error": ""
        }
      ]
    }
    ```
    
*   **400** The request contains errors and can't be processed. Verify the request format and parameter values and try again.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: BadRequest_ Bad Request
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104526Z",
      "status": 400,
      "message": "An error occurred while processing the request.",
      "path": "/api/v1/consents"
    }
    ```
    
*   **401** Authentication credentials are missing or invalid. Verify the supplied credentials.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: Unauthorized_ Unauthorized
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104526Z",
      "status": 401,
      "message": "The request lacks valid authentication credentials for the given resource.",
      "path": "/api/v1/consents"
    }
    ```
    
*   **500** An internal error occurred while processing the request.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: InternalServerError_ Internal Server Error
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104Z",
      "status": 500,
      "message": "An internal error occurred on the server while processing the request.",
      "path": "/api/v1/consents"
    }
    ```
    

### DELETE Delete consent records.

`DELETE /platform/messaging/consent/v1/consents`

Operation ID: `deleteConsentRecords`.

Deletes consent records.

To specify which consent records to delete, provide a comma-separated list of their contact point values and a channel type. Optionally, include `csctIds` to delete subscription-level consent records. Provide up to 200 contact point values per request.

If you include the `csctIds` property, its value must contain the same number of comma-separated items as the value of `contactPointValues`. If the lengths of these properties are different, the API rejects the request and returns an HTTP 400 response. If your request doesn't include `csctIds`, the system performs a channel-level delete to each listed contact point value.

Each deleted record also emits a consent audit trail event. If the system fails to generate an audit trail event, the entire request doesn't fail. Audit trail events for deleted consent records contain the information in this table.

| Event | Value |
| --- | --- |
| `ConsentUpdateAction` | `Deleted` |
| `ConsentStatus` | `Absent` |
| `ConsentCapturedSourceName` | `Public API` |
| `ConsentCapturedSourceType` | `API` |
| `ConsentCaptureSourceDateTime` | The date and time when the record was deleted |

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to REST API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    
*   `contactPointValues` (query, string, required) A comma-separated list of up to 200 email addresses, phone numbers, or a combination of both.
*   `channelType` (query, ConsentChannelType, required)
*   `consentLevel` (query, ConsentLevel)
*   `csctIds` (query, string) An optional, comma-separated list of communication subscription consent type (CSCT) IDs. If you include the `csctIds` property, its value must contain the same number of comma-separated items as the value of `contactPointValues`. If the lengths of these properties are different, the API rejects the request and returns an HTTP 400 response.

#### Responses

*   **200** Indicates that at least one record specified in the deletion request was deleted successfully and at least one record failed.
    
    Media type: `application/json`. Schema: `PublicConsentMutationResponse`.
    
    _Example: same as POST /platform/messaging/consent/v1/consents 201 response._
    
*   **204** All records specified in the request were deleted successfully. The response doesn't include a body.
*   **400** The request contains errors and can't be processed. Verify the request format and parameter values and try again.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: BadRequest_ Bad Request
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104526Z",
      "status": 400,
      "message": "An error occurred while processing the request.",
      "path": "/api/v1/consents"
    }
    ```
    
*   **401** Authentication credentials are missing or invalid. Verify the supplied credentials.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: Unauthorized_ Unauthorized
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104526Z",
      "status": 401,
      "message": "The request lacks valid authentication credentials for the given resource.",
      "path": "/api/v1/consents"
    }
    ```
    
*   **500** An internal error occurred while processing the request.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: InternalServerError_ Internal Server Error
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104Z",
      "status": 500,
      "message": "An internal error occurred on the server while processing the request.",
      "path": "/api/v1/consents"
    }
    ```
    

### PATCH Update channel-level or subscription-level consent records.

`PATCH /platform/messaging/consent/v1/consents`

Operation ID: `updateConsentRecords`.

Update a batch of consent records. You can update a maximum of 200 consent records per request.

The API processes each record independently, and the response aggregates the numbers of successful and failed updates across the entire request.

#### Parameters

*   `Authorization` (header, string, required) A unique, time-limited token that you can use to issue requests to REST API. Replace `YOUR_ACCESS_TOKEN` with your authentication token.
    
    _Example_
    
    ```
    Bearer YOUR_ACCESS_TOKEN
    ```
    

#### Request body (required)

Request payload for updating one or more channel-level or subscription-level consent records in batch.

Media type: `application/json`. Schema: `PublicConsentUpdateRequest`.

_Example_

```
{
  "records": [
    {
      "contactPointValue": "dcunningham@example.com",
      "channelType": "EMAIL",
      "consent": "OPT_IN",
      "csctId": "0eBWs0000001HmnMAE",
      "consentLevel": "SUBSCRIPTION",
      "capturedSource": "Web Registration",
      "capturedSourceType": "Web",
      "consentCapturedDateTime": "2026-06-024T01:23:45Z"
    }
  ]
}
```

#### Responses

*   **200** Indicates that a POST or PATCH consent operation was accepted. The response aggregates the numbers of successful and failed updates across the entire request.
    
    Media type: `application/json`. Schema: `PublicConsentMutationResponse`.
    
    _Example: same as POST /platform/messaging/consent/v1/consents 201 response._
    
*   **400** The request contains errors and can't be processed. Verify the request format and parameter values and try again.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: BadRequest_ Bad Request
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104526Z",
      "status": 400,
      "message": "An error occurred while processing the request.",
      "path": "/api/v1/consents"
    }
    ```
    
*   **401** Authentication credentials are missing or invalid. Verify the supplied credentials.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: Unauthorized_ Unauthorized
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104526Z",
      "status": 401,
      "message": "The request lacks valid authentication credentials for the given resource.",
      "path": "/api/v1/consents"
    }
    ```
    
*   **500** An internal error occurred while processing the request.
    
    Media type: `application/json`. Schema: `ServiceError`.
    
    _Example: InternalServerError_ Internal Server Error
    
    ```
    {
      "timestamp": "2024-05-20T08:38:37.104Z",
      "status": 500,
      "message": "An internal error occurred on the server while processing the request.",
      "path": "/api/v1/consents"
    }
    ```
    

## Schemas

### ConsentChannelType

The channel type of the consent record.

Type: `string`.

Allowed values: `EMAIL`, `RCS`, `SMS`, `WHATSAPP`.

### PublicConsentGetResponse

A consent record returned from a GET request.

In a channel-level response, the record includes channel consent status and omits the subscription consent fields.

In a subscription-level response, the record includes channel-level and subscription-level consent fields.

*   `contactPointValue` (_ContactPointValue_)
*   `consent` (_ConsentStatus_)
*   `channelType` (_ConsentChannelType_)
*   `csctId` (_CommunicationSubscriptionChannelTypeId_)
*   `messagingChannelConsent` (_ConsentStatus_)
*   `messagingSubscriptionConsent` (_ConsentStatus_)

### ServiceError

*   `id` (_string_)

### PublicConsentCreateRequest

Request body for a request to create consent records. Can include a combination of channel-level and subscription-level records.

*   `records` (_array of PublicConsentRecord_, required)  
    Minimum items: 1.

### PublicConsentMutationResponse

A response body for creation and update requests. The response includes the numbers of successes and failures for each request.

*   `totalProcessed` (_integer_) The number of unique contact points in the request.
*   `succeeded` (_integer_) The number of consent records that were successfully created, updated, or deleted.
*   `failed` (_integer_) The number of consent records in the request that resulted in a failure.
*   `errors` (_array of PublicConsentRecordError_) A list that contains information about errors that occurred when processing the request. Present only when one or more records failed.

### ConsentLevel

Determines whether the operation targets channel-level or subscription-level consent. If the request doesn't include the `csctIds` property, the request targets channel-level consent.

Type: `string`.

Allowed values: `CHANNEL`, `SUBSCRIPTION`.

### PublicConsentUpdateRequest

Request body for a request to update consent records.

*   `records` (_array of PublicConsentUpdateRecord_, required)  
    Minimum items: 1.

### ContactPointValue

The point of contact for a subscriber whose consent value you're changing. The value of this property depends on the value of the `channelType` property.

*   If the value of `channelType` is `SMS` or `RCS`, use the subject's phone number in E.164 format, such as `+14255550123`.
*   If the value of `channelType` is `Email`, use the subject's email address in RFC 5321 & RFC 5322 format, such as `dcunningham@example.com`.

Type: `string`.

Minimum length: 3. Maximum length: 320.

### ConsentStatus

The consent status.

Type: `string`.

Allowed values: `DOUBLE_OPT_IN`, `OPT_IN`, `OPT_IN_PENDING`, `OPT_OUT`.

### CommunicationSubscriptionChannelTypeId

A compound key that combines the contact point value, the subscription ID, and the channel type ID.

Type: `string`.

Minimum length: 18. Maximum length: 18. Pattern: ^\[0-9A-Za-z\]+$.

### PublicConsentRecord

A single record in a request to create or update a consent record. Supports channel-level and subscription-level consent.

*   `contactPointValue` (_ContactPointValue_, required)
*   `channelType` (_ConsentChannelType_, required)
*   `consent` (_ConsentStatus_, required)
*   `csctId` (_CommunicationSubscriptionChannelTypeId_)
*   `consentLevel` (_ConsentLevel_)
*   `capturedSource` (_ConsentCapturedSource_)
*   `capturedSourceType` (_ConsentCapturedSourceType_)
*   `consentCapturedDateTime` (_DateTime_)

### PublicConsentRecordError

*   `index` (_integer_) The position of the failed record. The first record in the records array in the request has an index of 0.
*   `contactPointValue` (_ContactPointValue_)
*   `error` (_string_) Information about the error that occurred when processing the request.

### PublicConsentUpdateRecord

A single record in a request to update consent records. Supports channel-level and subscription-level consent.

*   `contactPointValue` (_ContactPointValue_, required)
*   `channelType` (_ConsentChannelType_, required)
*   `consent` (_ConsentStatus_, required)
*   `csctId` (_CommunicationSubscriptionChannelTypeId_)
*   `consentLevel` (_ConsentLevel_)

### ConsentCapturedSource

The source that the consent was captured from. If you don't provide this value in a create request, the API uses the default value, `Public API`.

Type: `string`.

### ConsentCapturedSourceType

The source type that the consent was captured from. If you don't provide this value in a create request, the API uses the default value, `API`.

Type: `string`.

### DateTime

The date and time when the consent was captured, recorded as an ISO 8601 timestamp. If you don't provide this value in a create request, the API uses the date and time at the point when it received the request.

Type: `string (date-time)`.