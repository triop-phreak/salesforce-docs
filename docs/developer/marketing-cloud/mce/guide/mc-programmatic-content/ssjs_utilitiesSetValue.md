---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bede4eea0a3055ca0dd1398c638101e97f3b4380d1fb0898d62d4c541a1bd185
title: SetValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesSetValue.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesSetValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7c0a36d2f8568d97820023e106615d4fca9be8afee2249084b695ea768dd70c
products:
  - Marketing Cloud Engagement
---
# SetValue

Sets the value of an HTTP header.

**note:** You can’t use this function to change the `host` and `content-length` headers. The value of `host` is always set to the domain of the URL that the request was sent to. The value of `content-length` is always set to the length of the content in the request.

## Syntax

`SetValue(1, 2)`

| Ordinal | Type   | Description                                |
| ------- | ------ | ------------------------------------------ |
| 1       | string | Required. The name of the header to set.   |
| 2       | string | Required. The value to set for the header. |

## Usage

This example sets the `From` address in the HTTP header.

```js
HTTPHeader.SetValue("From", "aruiz@example.com");
```
