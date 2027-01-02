---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c0c5a30e2d70687d38c889e0de0fd7e057c924fae0cac83a7b63df734bf32d1
title: GetFormField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesGetFormField.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesGetFormField.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89e06bac7b33f77a53753d3b91f285d97663670e201dd1e2f50c8b6f4bf4bdac
products:
  - Marketing Cloud Engagement
---
# GetFormField

Returns the value of the form field that has the specified key in an HTTP POST request to the page. If the request doesn't include that form field, the function returns `null`.

## Syntax

`GetFormField(1)`

## Function Properties

| Ordinal | Type   | Description                                                         |
| ------- | ------ | ------------------------------------------------------------------- |
| **1**   | String | Required. The key value used to identify the applicable form field. |

## Members

You can retrieve member values by specifying these strings:

- `ApplicationID`
- `PackageID`
- `ApplicationBaseURL`
- `URL`
- `PagePath`
- `Method`

## Example

This code example requests a form field based on the supplied key.

```js
Request.GetFormField("bar");
```

This example shows how to call a member.

```js
var requestURL = Request.URL();
var requestMethod = Request.Method();
```

**note:** Escape all HTML form field information.
