---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c19c6afef1c3c5e2859509f70dc7f74250e90f4ad6c86b102fa0bb04b85f22e7
title: POST /interaction/v1/interactions/resume/key:{definitionKey}?versionNumber={versionNumber}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/JourneyResumeByDefinitionKey.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_interaction/JourneyResumeByDefinitionKey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83c4421a2d84fd9d4e8f9a2ca9f1d0c5f48be2a347a7ce51898d06cd614aefaf
products:
  - Marketing Cloud Engagement
---
# POST /interaction/v1/interactions/resume/key:{definitionKey}?versionNumber={versionNumber}

## Overview

Resumes the paused journey that matches the specified definitionKey.

### URL Parameters



| Name              | Type    |              | Description                                                                                                                                         |
| ----------------- | ------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **definitionID**  | string  | **Required** | The ID of the journey to be resumed, expressed in the form of a GUID (UUID).                                                                        |
| **versionNumber** | integer | **Required** | The version number of the journey to be resumed. This parameter is optional only when the allVersions parameter is true.                            |
| **allVersions**   | integer |              | Indicates whether to resume all versions of the journey. This parameter is required only when you don't provide a versionNumber in the request URL. |

## Usage

### Example Request

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST  /interaction/v1/interactions/resume/unique-UUID-provided-by-SFMC?versionNumber=1&allVersions=false
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Response: No Errors

```js
HTTP/1.1 202 Accepted
{
    "status": "Accepted"
}
```

### Response: Missing Version Number

```js
HTTP/1.1 400
{
    "message": "AllVersions=true or VersionNumber required.",
    "errorcode": 10005,
    "documentation": ""
}
```

### Response: No Journey That Can Be Resumed Matches the Key

```js
HTTP/1.1 400
{
    "message": "An interaction must be in paused status to be resumed.",
    "errorcode": 10000,
    "documentation": ""
}
```

### Response: Runtime Error

```js
HTTP/1.1 400
{
    "message": "{{{ERROR_OPEN_SUPPORT_CASE}}}",
    "errorcode": 30000,
    "documentation": ""
}
```

### Response: Empty or Incorrect Authorization Token

```js
HTTP/1.1 401
{
    "documentation": "https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/error-handling.htm",
    "errorcode": 0,
    "message": "Not Authorized"
}
```
