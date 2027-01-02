---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1919eaecbf2303a06cc16dfb5958403997a392a0a5eb65e55282d0661a037e29
title: DELETE /hub/v1/nestedtags/{tagId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deleteNestedTags.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/deleteNestedTags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcce2a3e509b3d1df4b7de75501eb1f0ecdca3d54afd0d858f195152ea57a115
products:
  - Marketing Cloud Engagement
---
# DELETE /hub/v1/nestedtags/{tagId}

## Overview

Deletes an existing tag and all of its nested tags.

### URL Parameters



| Name      | Type   |              | Description              |
| --------- | ------ | ------------ | ------------------------ |
| **tagId** | number | **Required** | ID of the tag to delete. |

## Usage

### Example Request

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
DELETE /hub/v1/nestedtags/14
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Example Response

```js
HTTP/1.1 204 No Content
```
