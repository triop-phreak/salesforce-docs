---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 540941bcc6834b072c4954830afebdbc2d3f03931f54857ae6f4a042bc4e8c57
title: Redirect()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/sites/mc-ampscript-reference-sites-redirect.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sites/mc-ampscript-reference-sites-redirect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 160edeb4b3af89a7853119b5d1f275015ff452acc16f789b0126d41eceeead76
products:
  - Marketing Cloud Engagement
---
# Redirect()

Redirects landing page visitors to a different URL.

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>❌ No</td>
  </tr>
</table>

## Syntax

```
Redirect(redirectUrl)
```

The `Redirect()` function has one parameter:

- `redirectUrl` (string): Required. The URL to redirect to.

## Usage

To use the function, pass it a URL to redirect to. Place the function on a landing page.

```
%%=Redirect('https://example.com')=%%
```

The page returns an HTTP 302 response, and the customer is automatically redirected to the new URL.

A common use case is to combine this function with [Concat()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/string/mc-ampscript-reference-string-concat.md) to pass a query parameter. This example concatenates the customer's subscriber key to a URL string.

```
%%[
  Set @SubscriberKey = _subscriberKey
  If not Empty (@SubscriberKey) then
    Redirect(Concat('https://www.example.com&key=', @SubscriberKey))
  EndIf
]%%
```
