---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcc124868da3f0125f1e569118b5df81033227da2f852dbe5995ff8b3fda958b
title: Execute Anonymous Apex with the executeAnonymous Resource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-rest-resources-apex-anonymous.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-apex-anonymous.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36e7f5c267a3545a5b7f3a1969aa4a2782f15ea65c2a9c21f4e31df854ec2931
products:
  - Salesforce Platform
---

# Execute Anonymous Apex with the executeAnonymous Resource

Run anonymous Apex code in your org and get the result of the execution. Send the code either in the URL query parameter of a GET request or in the body of a POST request. POST requests keep your code out of standard HTTP access logs, support payloads beyond URL character limits, and align with standard semantics for operations that modify data. This endpoint supports GET requests in API version 29.0 and later. POST requests are supported in API version 69.0 and later.

**important:** GET request support may be removed in a future release. Update your scripts, tools, and integrations to use POST requests.

## Syntax

**URI**: `/services/data/vXX.X/tooling/executeAnonymous/`

**HTTPS Method**: GET, POST

**Authentication**: `Authorization: Bearer token`

**Format**: JSON, XML

## Request Query Parameters

GET requests use this query parameter.

### anonymousBody

- **Type**: Enum of type String
- **Description**: The anonymous Apex code to run. URL-encode the code.

## Request Headers

### Content-Type

- **Type**: String
- **Description**: Required for POST requests. The format of the request body.
- **Valid Values**: `application/json`, `application/xml`, `text/xml`

### Accept

- **Type**: String
- **Description**: The format of the response.
- **Valid Values**: `application/json`, `application/xml`, `text/xml`

## Request Body Properties

The request body for a POST request contains one property.

### anonymousBody

- **Type**: String
- **Description**: The anonymous Apex code to run. You don't have to URL-encode the code. The value is required and can't be null.

## Response Body Properties

The response is an [ExecuteAnonymousResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executeanonymous-result.html) object. It has the same structure for POST and GET requests.

### line

- **Type**: Integer
- **Description**: The line number of the compilation error or runtime exception. The value is `-1` if a line isn't applicable.

### column

- **Type**: Integer
- **Description**: The column number of the compilation error or runtime exception. The value is `-1` if a column isn't applicable.

### compiled

- **Type**: Boolean
- **Description**: Indicates whether the Apex code compiled successfully. The value is `true` if the code compiled.

### success

- **Type**: Boolean
- **Description**: Indicates whether the Apex code ran successfully. The value is `true` if the code compiled and ran without an unhandled exception.

### compileProblem

- **Type**: String
- **Description**: The compilation error. The value is `null` if the code compiled.

### exceptionMessage

- **Type**: String
- **Description**: The message of the unhandled exception. The value is `null` if the code didn't throw an exception.

### exceptionStackTrace

- **Type**: String
- **Description**: The stack trace of the unhandled exception. The value is `null` if the code didn't throw an exception.

## Status Codes

| Status Code                | Error Code                                | Description                                                                           |
| -------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------- |
| 200 OK                     | N/A                                       | The request is valid.                                                                 |
| 400 Bad Request            | `JSON_PARSER_ERROR` or `XML_PARSER_ERROR` | The JSON or XML in the request body is malformed, or the request body is empty.       |
| 400 Bad Request            | `ARGUMENT_OBJECT_PARSE_ERROR`             | The `anonymousBody` property is missing, is null, or isn't a string.                  |
| 415 Unsupported Media Type | `UNSUPPORTED_MEDIA_TYPE`                  | The `Content-Type` header isn't `application/json`, `application/xml`, or `text/xml`. |

Error responses never include the Apex code from your request.

## Usage

- POST and GET requests run with the same permissions, transaction limits, and response structure.
- Use POST requests to run code that changes data, as they prevent clients and proxies from automatically retrying and rerunning scripts that change data.
- Salesforce blocks all `/executeanonymous` requests from components in managed packages. See [Block Execute Anonymous from Managed Packages (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_block_exec_anon_ru.htm&type=5).

**note:** The Salesforce CLI command [`sf apex run`](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_run.html), which calls the REST `/executeAnonymous` endpoint, still uses GET requests. It doesn’t support POST requests yet.

## Examples

### Example POST Request Body in JSON

```json
{
  "anonymousBody": "System.debug('Hello world.');"
}
```

### Example POST Request Body in XML

```xml
<executeAnonymous>
  <anonymousBody>System.debug('Hello world.');</anonymousBody>
</executeAnonymous>
```

### Example GET Request

```bash
curl -X GET "https://MY_DOMAIN_NAME.my.salesforce.com/services/data/v69.0/tooling/executeAnonymous/?anonymousBody=System.debug('Hello%20world.');" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json"
```

### Example Response Body

Returned if the code compiles and runs successfully.



```json
{
  "line": -1,
  "column": -1,
  "compiled": true,
  "success": true,
  "compileProblem": null,
  "exceptionStackTrace": null,
  "exceptionMessage": null
}
```

**See Also**

- [_SOAP API Reference_: executeAnonymous](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executeanonymous.html)
- [_Apex Developer Guide_: Anonymous Blocks](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-anonymous-block.html)
