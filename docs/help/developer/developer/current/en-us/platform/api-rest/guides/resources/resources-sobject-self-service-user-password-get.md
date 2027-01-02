---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49e711ff8d5f398408fe745a42178974352a680d83d50ad0dfc92d23ef4c6f10
title: Get Self-Service User Password Expiration Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-sobject-self-service-user-password-get.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-self-service-user-password-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86a744af56575c61962a73daeacecadb1360e3dcc8f8afd141b1207637b7111f
products:
  - Salesforce Platform
---

# Get Self-Service User Password Expiration Status

Retrieves a self-service user’s password expiration status based on the specified user ID. A True or False value is returned in the response body. This resource is available in REST API version 24.0 and later.

If the session doesn’t have permission to access the user information, an INSUFFICIENT_ACCESS error is returned.

## Syntax

**URI:** `/services/data/vXX.X/sobjects/SelfServiceUser/selfServiceUserId/password`

**Formats:** JSON, XML

**HTTP Method:** GET

**Authentication:** `Authorization: Bearer token`

**Parameters:** None required

## Example

For examples of getting password information, setting a password, and resetting a password, see [Manage User Passwords](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-sobject-user-password.md).

**See Also**  


-   [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/)

