---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 93b500089eeb2007082cead9694a91a31434eaee8f3997a9d0444d37dc693f5a
title: URL (dw::core::URL)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-url.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-url
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c13174ce81b5a8de7115243ac29af701e897d9066972dcc00da795d8a5819a49
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
---
product: DataWeave
version: 2.3
---

# URL (dw::core::URL)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This module contains helper functions to work with Strings.

To use this module, you must import it to your DataWeave code, for example, by adding the line
`import * from dw::core::URL` to the header of your DataWeave script.

## Functions

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.3/dw-url-functions-compose">compose</a></p></td><td><p>Uses a custom interpolator to replace URL components with a <code>encodeURIComponent</code> result.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.3/dw-url-functions-decodeuri">decodeURI</a></p></td><td><p>Decodes the escape sequences (such as <code>%20</code>) in a URI.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.3/dw-url-functions-decodeuricomponent">decodeURIComponent</a></p></td><td><p>Decodes a Uniform Resource Identifier (URI) component previously created by <code>encodeURIComponent</code> or a similar routine.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.3/dw-url-functions-encodeuri">encodeURI</a></p></td><td><p>Encodes a URI with UTF-8 escape sequences.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.3/dw-url-functions-encodeuricomponent">encodeURIComponent</a></p></td><td><p>Escapes certain characters in a URI component using UTF-8 encoding.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.3/dw-url-functions-parseuri">parseURI</a></p></td><td><p>Parses a URL and returns a <code>URI</code> object.</p></td></tr></tbody></table>

## Types

- [URL Types](https://docs.mulesoft.com/dataweave/2.3/dw-url-types)
