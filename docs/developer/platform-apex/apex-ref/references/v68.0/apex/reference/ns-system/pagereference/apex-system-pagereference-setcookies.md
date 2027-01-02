---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f84249af01e21324b5a85fa961185d4c24b300419e1e2285cfd63d9c8be3cd3
title: setCookies(cookies)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/pagereference/apex-system-pagereference-setcookies.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-setcookies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a4726e132bf0c41beea22a2e48bac1c21982c1e017d49c4121425b098d32262
products:
  - Salesforce Platform
---

# setCookies(cookies)

Creates a list of cookie objects. Used in conjunction with the `Cookie` class.

## Signature

`public Void setCookies(Cookie[] cookies)`



## Parameters

-   **_cookies_**: Type: [System.Cookie](https://developer.salesforce.com/docs/platform/apex-ref/references/cookie/apex-classes-sites-cookie.md)[]

## Return Value

Type: Void

## Usage

**important:** -   Cookie names and values set in Apex are URL encoded, that is, characters such as @ are replaced with a percent sign and their hexadecimal representation.
-   The `setCookies` method adds the prefix “`apex__`” to the cookie names.
-   Setting a cookie's value to `null` sends a cookie with an empty string value instead of setting an expired attribute.
-   After you create a cookie, the properties of the cookie can't be changed.
-   Be careful when storing sensitive information in cookies. Pages are cached regardless of a cookie value. If you use a cookie value to generate dynamic content, you should disable page caching. For more information, see [Configure Site Caching](https://help.salesforce.com/articleView?id=platform.sites_caching.htm&type=5) in Salesforce Help.

