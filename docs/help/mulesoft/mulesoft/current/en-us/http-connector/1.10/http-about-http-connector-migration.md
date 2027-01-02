---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c5057edc0aa9f187355dbe0770ba4bde967093ab0d365639b23a59003ff56c4
title: About HTTP Connector Migration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/http-connector/1.10/http-about-http-connector-migration.md
canonical_url: https://docs.mulesoft.com/http-connector/1.10/http-about-http-connector-migration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5fc397b9467f34063eff83c61a7b95054f4875a645ca47b0471856705993a456
description: MuleSoft Documentation Site
products:
  - HTTP Connector
release: "1.10"
latest: false
---
---
product: HTTP Connector
version: 1.10
keywords: http, https, request, requester
---

# About HTTP Connector Migration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for HTTP (HTTP Connector) contains the following key behavior differences:

- The `http:listener-config` element has a new inner connection element `http:listener-connection`.

- The `http:request-config` element has a new inner connection element `http:request-connection`.

- The HTTP body parameter replaces the source parameter in the request and is incorporated into the
  listener’s response and error response.

- The HTTP **Listener** source and HTTP **Request** operation return attributes.

- The HTTP **Request** configuration has the **Enabled Cookie** parameter set to `true` (default).

- HTTP parsing has been removed because DataWeave now manages special MIME types. Use DataWeave
  syntax to read and write payloads.

- The HTTP **Load static resource** operation XML code `static-resource-handler` is renamed to
  `load-static-resource`.

- To access HTTP listener and HTTP request attributes, the following DataWeave syntax replaces the
  Mule Expression Language (MEL) expressions for accessing past properties:

  `#[attributes.<parameter>]`

  For expression mapping details, refer to the
  [HTTP Connector XML Reference](https://docs.mulesoft.com/http-connector/1.10/http-connector-xml-reference) documentation.

- The following constructs are removed in Mule 4:

  - Request and response builders, `http:request-builder` and `http:response-builder`

  - Worker threading profile

    The request, response, and error-response replace the builders. Using DataWeave expressions
    eliminates the need for building parameters.

## See Also

- [HTTP Connector XML Reference](https://docs.mulesoft.com/http-connector/1.10/http-connector-xml-reference)

- [HTTP Connector Reference](https://docs.mulesoft.com/http-connector/1.10/http-documentation)
