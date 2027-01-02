---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a226e472b7572ca208304feeb0887e50eb06162c17cb231849e77de25e54c3f
title: getCookies()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/pagereference/apex-system-pagereference-getcookies.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-getcookies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7192d9f378769a9eb80a53bf95bed58850bb833f9034ccc2a124a8a0eb140ed
products:
  - Salesforce Platform
---

# getCookies()

Returns a map of cookie names and cookie objects, where the key is a String of the cookie name and the the value contains the cookie object with that name.

## Signature

`public Map<String, System.Cookie> getCookies()`



## Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md), [System.Cookie](https://developer.salesforce.com/docs/platform/apex-ref/references/cookie/apex-classes-sites-cookie.md)>

## Usage

Used in conjunction with the `Cookie` class. Only returns cookies with the “`apex__`” prefix set by the `setCookies` method.

