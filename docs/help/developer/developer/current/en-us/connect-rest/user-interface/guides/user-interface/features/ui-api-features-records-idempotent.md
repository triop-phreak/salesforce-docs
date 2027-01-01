---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 840f6b4251c6cb591da273868d428fc0e27eba2b145a8ac82a048a26b8c858c7
title: Prevent Record Duplication with Idempotent Record Writes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/features/ui-api-features-records-idempotent.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-idempotent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3059db1c58f4c7a9856a4a7d722ac768d8232df448f6762300f45bccd4e272c1
products:
  - Salesforce Platform
---

# Prevent Record Duplication with Idempotent Record Writes

Use idempotent record writes to avoid duplication of records and server operations, which can occur when an app or client encounters a network connection issue.

To make a request idempotent, include an `Idempotency-Key` value in your request header. By making a request idempotent, your records on the server remain in the same state even if an identical request is made once or multiple times. Salesforce uses server storage to store the cached response of an idempotent request.

Only the `/ui-api/records/{recordId}` resource supports idempotent record writes for the POST, PATCH, and DELETE methods. The following table describes idempotent record write support for specific UI API resources.

| UI API Resource                                                                                                            | POST                                                            | PATCH                                                           | DELETE                                                          |
| -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- |
| [`/ui-api/records`](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/createRecord)            | ![Yes](https://developer.salesforce.com/media/user-interface/checkmark_16x16.png) |                                                                 |                                                                 |
| [`/ui-api/records/{recordId}`](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/updateRecord) | ![Yes](https://developer.salesforce.com/media/user-interface/checkmark_16x16.png) | ![Yes](https://developer.salesforce.com/media/user-interface/checkmark_16x16.png) | ![Yes](https://developer.salesforce.com/media/user-interface/checkmark_16x16.png) |
| [`/ui-api/records/content-documents/​content-versions`](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-content-document.md)                       | ![Yes](https://developer.salesforce.com/media/user-interface/checkmark_16x16.png) |                                                                 |                                                                 |
| [`/ui-api/records/content-documents/​${contentDocumentId}/content-versions`](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-content-document.md)  | ![Yes](https://developer.salesforce.com/media/user-interface/checkmark_16x16.png) |                                                                 |                                                                 |

When a unique `Idempotency-Key` request header is passed to a supported resource, the response for a server data mutation operation is stored. Subsequently, next time a request is sent to the same resource with the same `Idempotency-Key` value, the cached response is returned instead of performing a server data mutation operation.

**note:** An idempotent request supports a response size up to 9 MB. If your request results in a larger response size, idempotency isn’t honored, but the request doesn’t fail. Retrying the same request results in duplication on the server.

Idempotent record writes save server processing costs by returning cached response for POST, PATCH, and DELETE operations.

## Include an Idempotency Key Value

In your request header, pass in an [`Idempotency-Key` value](https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-idempotency-key-header) in the [UUID v4 format](https://datatracker.ietf.org/doc/html/rfc4122). You can use a library that supports UUID v4 generation, including the [Java UUID utility](https://docs.oracle.com/javase/7/docs/api/java/util/UUID.html).

```bash
curl --location --request POST 'https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v56.0/ui-api/records' \
--header 'Authorization: Bearer AUTH_TOKEN' \
--header 'Content-Type: application/json' \
--header 'Idempotency-Key: 12cfe4e6-e477-4de8-aa4e-95d31aa2be24' \
--header 'Cookie: BrowserId=yVVAfz9GEeuRCtc5jOsncA; CookieConsentPolicy=0:0' \
--data-raw '{
    "apiName": "ResourceAbsence",
    "fields": {
        "CreatedDate": "2022-12-01T14:52:16.000Z",
        "LastModifiedDate": "2022-12-01T14:52:16.000Z",
        "ResourceId": "0Hnxx0000004C92CAE",
        "Start": "2022-12-02T14:52:16.000Z",
        "End": "2022-12-03T14:52:16.000Z"
    }
}'

```

**tip:** We recommend that you use a unique `Idempotency-Key` header value for each unique operation. The idempotency key doesn't provide idempotency indefinitely and auto-expires after 30 days if the same key is reused.

When the idempotency key expires after 30 days, the cached record that’s associated with the idempotency key is deleted. If the same idempotency key is used again after it’s deleted, the key is treated as a new idempotency key. A new cached response is then stored when an idempotent request is received the first time.

## Example: Upload a File With An Idempotency Key

Let’s look at how you can [upload a file](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-content-document.md) using an idempotency key. To send the idempotent request, include `Idempotency-Key` in your request header.

```bash
curl -H "X-PrettyPrint: 1" \
-F 'json={"title":"Example image", "description":"Your description"}' \
-F "fileData=@image.jpg;type=application/octet-stream" \
-X POST https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v58.0/ui-api/records/content-documents/content-versions \
-H 'Authorization: Bearer AUTH_TOKEN' \
-H 'Idempotency-Key: YOUR_KEY'
```

When you send the request, notice the `id` values in the `contentDocument`, `contentDocumentLinks`, and `contentVersion` fields. If you resend the request using the same idempotency key, the response is returned without any server-side operations and the `id` values remain the same, indicating that the file doesn’t get uploaded a second time.

## HTTP Status Error Codes

An idempotent request returns [2XX status codes](https://developer.salesforce.com/docs/platform/user-interface/get-started/ui-api-errors.md) for a successful operation. It can also return one of these HTTP status error codes.

- 400

  - : You can receive one of the following errors.

    - `Idempotency not supported`—Remove the `Idempotency-Key` header and retry the operation.
    - `Idempotency-Key is not in valid format`—Generate a new `Idempotency-Key` header value and retry the operation.

- 409

  - : Either a different user has issued the same request earlier or this duplicate request is issued within a short time because an earlier request terminated abruptly. If you include a `Retry-After` header, a follow-up request is sent.

- 422

  - : The `Idempotency-Key` header value is already used by the same user for a different request. Generate a new `Idempotency-Key` value and retry the operation.

- 5XX

  - : A server error has occurred. If you include a `Retry-After` header, a follow-up request is sent.
