---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bd84d97a9522d447a3214f2fa2645f020c028e2e266f072d886422fa7a3f330
title: RedirectTo()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/fun_http/mc-ampscript-reference-http-redirect-to.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-http/mc-ampscript-reference-http-redirect-to.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1d97be15d3601a1aa687d1fc6ddf6b35622f91c1972e1973f0b621a8ec7ed39
products:
  - Marketing Cloud Engagement
---
# RedirectTo()

Creates a link using data from an attribute, data extension field, or variable.

Only use this function in HTML emails within the href attribute of an `<a>` tag. In text emails, include the prefix `http://` and ensure that there are no spaces within the parentheses.

To retain tracking information for clicked links, include the anchor tags `<a>...</a>` within the email body itself rather than in the link that you retrieve using this function. This function only provides tracking information for clickable links in an email message. You can’t retrieve tracking information when using this function with URLs stored in a variable or used as part of a query string parameter.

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
RedirectTo(targetUrl)
```

The `RedirectTo()` function has one parameter:

- `targetUrl` (string): Required. The URL string to redirect to.

## Usage

To use this function, pass it a URL to redirect to.

This example uses a data extension called Vacation_Deals that contains the data in this table.

| Customer_ID | Type   | Link                        |
| ----------- | ------ | --------------------------- |
| 123         | Flight | http://example.com/flights/ |
| 123         | Car    | http://example.com/cars/    |
| 456         | Hotel  | http://example.com/hotels/  |

```
%%[
  Var @rows, @link, @cntr, @type
  Set @rows=LookupRows('Vacation_Deals', 'Customer_ID', '123')
  For @cntr=1 to Rowcount(@rows) do
    Set @type=Field(Row(@rows, @cntr), 'type')
    Set @link=Field(Row(@rows, @cntr), 'link')
]%%
<a href='%%=RedirectTo(@link)=%%'>%%=v(@type)=%%</a>
%%[
    Next @cntr
]%%
```

The function returns two links:

```
Flight Deals
Car Deals
```

The "Flight Deals" link points to http://example.com/flights/, and the "Car Deals" link points to http://example.com/cars/.

This example shows how you can also use this function to include data extension values at the end of a hyperlink within an email message.

```
%%[
  Set @email = 'aruiz@example.com'
  Set @firstName = 'Angel'
  Set @url = Concat('http://www.example.com?email=', @email, '&name=', @firstName)
]%%
<a href = '%%=RedirectTo(@url)=%%'>Click Here</a>
```

The function returns a link that resembles this example.

```
http://www.example.com?email=aruiz@example.com&name=Angel
```
