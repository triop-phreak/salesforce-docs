---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9886b3c717bd38699515abb5fbb154a2185e8d2c87d349b93acc9771c7cddb8c
title: GUID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformUtilityGUID.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformUtilityGUID.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8163c02ffbbcf4fe8a41138a11bb2e50cb6f3d72f3d78487922231cb9cd35168
products:
  - Marketing Cloud Engagement
---
# GUID

Returns a random globally unique ID (GUID).

## Syntax

`Platform.Function.GUID()`

This function doesn't accept any parameters.

## Example

This code example generates a random GUID.

```js
<script runat="server">var randomID = Platform.Function.GUID();</script>
```
