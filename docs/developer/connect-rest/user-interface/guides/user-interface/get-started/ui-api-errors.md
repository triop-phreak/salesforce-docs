---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ae0fcf2e005d24f6a8ab5ce2bd61e1f29193e088f4da17248b779c68522ad9e
title: Status Codes and Error Responses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/get-started/ui-api-errors.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14ad836b9d72f38e6d41d3741cd1adb1ac9c4f88c638aa82cfa4df9aa990318e
products:
  - Salesforce Platform
---

# Status Codes and Error Responses

The response header contains an HTTP status code. If the response isn’t successful, the response body contains an error message, and if appropriate, information about the field or object where the error occurred.

| HTTP Status Code | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 200              | Success with GET, PATCH, or HEAD request                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 201              | Success with POST request                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 204              | Success with DELETE                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 400              | The request could not be understood, usually because the ID is not valid for the particular resource. If the request is for a batch record operation, see the corresponding usage guidelines.<ul><li>[Create a Batch of Records](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/createBatchRecords)</li><li>[Update a Batch of Records](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/createBatchRecords)</li><li>[Delete a Batch of Records](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/createBatchRecords)</li></ul> |
| 401              | The session ID or OAuth token has expired or is invalid. Or, if the request is made by a guest user, the resource isn’t accessible to guest users. The response body contains the `message` and `errorCode`.                                                                                                                                                                                                                                                                                                                                                                                                    |
| 403              | The request has been refused. Verify that the context user has the appropriate permissions to access the requested data, or that the context user is not an external user.                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 404              | Either the specified resource was not found, or the resource has been deleted.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 409              | A conflict has occurred. For example, an attempt was made to update a request to join a group, but that request had already been approved or rejected.                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 410              | The requested resource has been retired or removed. Delete or update any references to the resource.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 412              | A precondition has failed. For example, in a batch request, if `haltOnError` is `true` and a subrequest fails, subsequent subrequests return 412.                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 500              | An error has occurred within Lightning Platform, so the request could not be completed. Contact Salesforce Customer Support.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 503              | Too many requests in an hour or the server is down for maintenance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

## Example

This request requires a 15 or 18 character record ID, but this record ID doesn't contain enough characters.

```nolang
GET /ui-api/record-ui/003R000000
```

The response body is:

```nolang
HTTP/1.1 400 Bad Request
Date: Tue, 29 Nov 2016 00:16:36 GMT
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Content-Security-Policy: reflected-xss block;report-uri /_/ContentDomainCSPNoAuth?type=xss
Content-Security-Policy: referrer origin-when-cross-origin
Set-Cookie: BrowserId=q27CK9tSSCeI3klUaYMo6A;Path=/;Domain=.salesforce.com;Expires=Sat, 28-Jan-2017 00:16:36 GMT
Expires: Thu, 01 Jan 1970 00:00:00 GMT
Content-Type: application/json;charset=UTF-8
Transfer-Encoding: chunked


[ {
  "errorCode" : "ILLEGAL_QUERY_PARAMETER_VALUE",
  "message" : "recordId should be a valid record ID: 003R000000"
} ]
```
