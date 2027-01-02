---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1817c060e420e46be1883123c0085d03c75f25669d158ae8abb1479baf51e04d
title: ParseJSON
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformUtilityParseJSON.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformUtilityParseJSON.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d61f4423a432329fa1733a081004c025d75910353b199eda332e0141bf459ae
products:
  - Marketing Cloud Engagement
---
# ParseJSON

Parses a supplied JSON string and returns an object or array from that value. This function doesn't execute functions within the supplied values.

The function accepts only a string. If you pass an array, the function returns an error. If the string doesn't start with `{` or `[`, the function returns the original string without parsing it. If the string is malformed JSON, the function returns `null`.

## Syntax

`ParseJSON(1)`

## Function Properties

| Ordinal | Type   | Description                    |
| ------- | ------ | ------------------------------ |
| **1**   | String | Required. The string to parse. |

## Example

This example uses `ParseJSON` to parse a JSON string that describes a subscriber.

```js
<script runat="server">
  Platform.Load("core", "1");

  var str = '{' +
    '"subscriberKey": "0012x00000AbCdE",' +
    '"emailAddress": "elena.nieto@example.com",' +
    '"firstName": "Elena",' +
    '"lastName": "Nieto",' +
    '"preferences": {' +
      '"language": "en-US", "optIn": true' +
    '},' +
    '"lists": ["Newsletter", "Product Updates"]' +
  '}';
  var obj = Platform.Function.ParseJSON(str);

  Platform.Response.Write("Name: " + obj.firstName + " " + obj.lastName + "<br>");
  Platform.Response.Write("Email: " + obj.emailAddress + "<br>");
  Platform.Response.Write("Language: " + obj.preferences.language + "<br>");
  Platform.Response.Write("Lists: " + obj.lists.join(", "));
</script>
```

The example writes the `firstName`, `emailAddress`, `preferences`, and `lists` values to the response.

```text
Name: Elena Nieto
Email: elena.nieto@example.com
Language: en-US
Lists: Newsletter, Product Updates
```
