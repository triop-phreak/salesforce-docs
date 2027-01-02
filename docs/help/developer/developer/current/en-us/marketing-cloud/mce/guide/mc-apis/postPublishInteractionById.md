---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2075a635216de15dd77860dd99ba44f1a61e826181e32bf9c275c1307d62f126
title: POST /interaction/v1/interactions/publishAsync/{id}?versionNumber={versionNumber}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/postPublishInteractionById.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_interaction/postPublishInteractionById.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7641c0889c94356fb6821508017c98abd304021be97d23744118562a2e8f2e9
products:
  - Marketing Cloud Engagement
---
# POST /interaction/v1/interactions/publishAsync/{id}?versionNumber={versionNumber}

## Overview

Publishes a journey version asynchronously. To call this resource, assign your API Integration the Automation | Interactions | Read scope.

### URL Parameters



| Name              | Type    |              | Description                                                              |
| ----------------- | ------- | ------------ | ------------------------------------------------------------------------ |
| **id**            | string  | **Required** | The ID of the journey to publish expressed in the form of a GUID (UUID). |
| **versionNumber** | integer | **Required** | Version number of the journey to publish                                 |

### Usage

**Example Request**

This request **asynchronously** publishes the journey specified by the ID request parameter. Only the versionNumber specified in the versionNumber QUERY Parameter will be published. You must provide a valid versionNumber.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /interaction/v1/interactions/publishAsync/{id}?versionNumber={versionNumber}
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example Response**

```js
HTTP/1.1 200
{
    "statusId": "bd93502a-773c-4588-81d9-d3c7ca0cc10a"
}
```

**Example Error Response**

```js
HTTP/1.1 500
{
    "documentation": "",
    "errorcode": 500,
    "message": "Internal Server Error"
}
```
