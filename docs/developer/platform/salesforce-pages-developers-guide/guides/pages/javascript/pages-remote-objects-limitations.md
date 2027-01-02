---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52641434ae7a82b08126ff30e920f970eeb12b7c6050529d7fbbf3427ca6ba3f
title: Visualforce Remote Objects Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/javascript/pages-remote-objects-limitations.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-remote-objects-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d0cf63a1ab797f962f48ede95d6a247159a16b07e4feb9ca229081748d46d8d
products:
  - Salesforce Platform
---

# Visualforce Remote Objects Limits

Visualforce Although Remote Objects isn’t subject to some resource limits, it comes with limitations of its own.

Remote Objects is subject to the following limits.

-   Remote Objects isn’t a way to avoid Salesforce service limits. Remote Objects calls aren’t subject to API limits, but Visualforce pages that use Remote Objects are subject to all standard Visualforce limits.
-   You can retrieve a maximum of 100 rows in a single request. To display more rows, submit additional requests by using the `OFFSET` query parameter.
-   Remote Objects doesn’t support `Blob` fields. You can’t retrieve or set the value of object fields of type `Blob`.
-   Setting the `rendered` attribute to `false` on Remote Objects components disables the generation of the JavaScript for those Remote Objects. Any page functionality that depends on unrendered Remote Objects should also be disabled.

