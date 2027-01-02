---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e2c49017521169b33ac3ef597073bb27ab37bbb207f87943a100f5d6bf20973
title: Return Headers Using sObject User Password
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-sobject-user-password-head.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-user-password-head.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e77de265e641217dc9e4b77544a5863b4c92e80f403811c412e43a6b097599c
products:
  - Salesforce Platform
---

# Return Headers Using sObject User Password

Returns only the headers that are returned by sending a GET request to the sObject User Password resource. This operation allows you to see returned header values of the GET request before retrieving the content itself. This resource is available in REST API version 24.0 and later.

If the session doesn’t have permission to access the user information, an INSUFFICIENT_ACCESS error is returned.

## Syntax

**URI:** `/services/data/vXX.X/sobjects/User/userId/password`

**Formats:** JSON, XML

**HTTP Method:** HEAD

**Authentication:** `Authorization: Bearer token`

**Parameters:** None required

## Example

For examples of getting password information, setting a password, and resetting a password, see [Manage User Passwords](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-sobject-user-password.md).

**See Also**  


-   [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/)

