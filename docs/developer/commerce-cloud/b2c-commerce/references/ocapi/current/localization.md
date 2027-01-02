---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5744acecd4ad126e4022b42ea17cd74737146d9b147bd762a49d9d53e5b8042c
title: OCAPI Localization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/localization.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/localization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 966887b529ee58024b9438e1d0c54e22840db9430b26db5089f6b777eaba8c65
products:
  - B2C Commerce
---
# OCAPI Localization

The Open Commerce API supports localized content.

## Shop API

The Shop API supports a single locale at a time. You can specify the locale by setting the `*locale*` parameter, which takes values in the format _\<language code>-\<country code>._ Otherwise, the Shop API uses the default locale of the site. Note: In Shop API the following locale fallback is performed: _Locale (en-US) > Language Locale (en) > Default locale (default)_. The following example shows how you can explicitly specify a locale:

```txt
REQUEST:
GET /dw/shop/v24_5/content/about_us?locale=en-US HTTP/1.1
Host: example.com
Accept: application/json

RESPONSE:
HTTP/1.1 200 OK
Content-Length: 351
Content-Type: application/json; charset=UTF-8

{
  "_v" : "24.5",
  "_resource_state" : "ba4e84383e1790597e49eeee34b201633d80ed3f499992f5af11d639dd903a36"
  "description" : "It all started with a series of observations...",
  "id" : "about-us",
  "name" : "About Us",
  "c_body" : "<h1 class=\"content-header\">About Us</h1><h2>It all started with a series of observations:</h2> ...",
  "c_greeting" : "How are you?"
}

```

## Data API

The Data API supports multiple locales at the same time. By default, localizable properties are returned as a map of all available localized values keyed by the locale identifier. However, you can explicitly specify a single locale by setting the `locale` parameter, which takes values in the format _\<language code>-\<country code>._ If you explicitly specify a locale, localizable properties are returned as a single map entry. Note: In Data API no locale fallback is performed.

The first example shows the default behavior, which returns a map of multiple localized values:

```txt
REQUEST:
GET /dw/data/v24_5/library/SiteGenesis/content/about-us HTTP/1.1
Host: example.com
Accept: application/json

RESPONSE:
HTTP/1.1 200 OK
Content-Length: 569
Cache-Control: max-age=0,no-cache,no-store,must-revalidate
Content-Type: application/json;charset=UTF-8

{
  "_v" : "24.5",
  "_resource_state" : "ba4e84383e1790597e49eeee34b201633d80ed3f499992f5af11d639dd903a36"
  "description" : {
    "default" : "It all started with a series of observations..."
  },
  "id" : "about-us",
  "link" : "https://example.com/s/-/dw/data/v24_5/libraries/SiteGenesis/content/about-us",
  "name" : {
    "default" : "About Us"
  },
  "c_body" : {
    "default" : "<h1 class=\"content-header\">About Us</h1><h2>It all started with a series of observations:</h2> ...",
    "de-DE" : "<h1 class=\"content-header\">Über uns</h1><h2>Alles begann mit einer Reihe von Untersuchungen:</h2> ..."
  },
  "c_greeting" :
  {
    "default" : "hello",
    "en" : "Good day",
    "en-US" : "How are you?",
    "en-GB" : "How do you do?",
    "de" : "Hallo",
    "de-DE" : "Guten Tag",
    "fr" : "Bonjour"
  }
}

```

The second example shows a response for an explicitly specified locale:

```txt
REQUEST:
GET /dw/data/v24_5/library/SiteGenesis/content/about-us?locale=en-US HTTP/1.1
Host: example.com
Accept: application/json

RESPONSE:
HTTP/1.1 200 OK
Content-Length: 569
Cache-Control: max-age=0,no-cache,no-store,must-revalidate
Content-Type: application/json;charset=UTF-8

{
  "_v" : "24.5",
  "_resource_state" : "ba4e84383e1790597e49eeee34b201633d80ed3f499992f5af11d639dd903a36"
  "id" : "about-us",
  "link" : "https://example.com/s/-/dw/data/v24_5/libraries/SiteGenesis/content/about-us",
  "c_greeting" :
  {
    "en-US" : "How are you?"
  }
}

```
