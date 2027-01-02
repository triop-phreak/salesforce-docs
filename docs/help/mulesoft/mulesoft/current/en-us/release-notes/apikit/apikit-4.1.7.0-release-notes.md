---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ac288b50d77f81ff4b2d47874f91da017c11421055573662d00c5b72be6af47d
title: APIkit for Mule 4 1.7.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-4.1.7.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-4.1.7.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 426f663c5d18618a0add540e61f74d6f7b6c5c248662ef06f48fe12c8079b763
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for Mule 4 1.7.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## September 26, 2022

## What’s New

- This release fixes bugs and updates dependencies.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.5 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.2 and later</p></td></tr></tbody></table>

<table><caption>Table 1. Dependency</caption> <colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Anypoint API Console</p></td><td><p>6.6.30</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.2 and later</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>APIkit Router</strong> no longer requires to quote query parameters if the type is defined as a union of repeatable strings and the value has only digits.</p></td><td><p>W-11210718</p></td></tr><tr><td><p>Multipart form validation now throws an exception if a required parameter is not sent.</p></td><td><p>W-11234660</p></td></tr><tr><td><p>The connector no longer throws an <strong>OutOfMemory</strong> error when validating a part of a multipart request defined as an array of <strong>file</strong> types.</p></td><td><p>W-11669811</p></td></tr><tr><td><p>The result of <strong>RequestValidator</strong> now returns the correct content length when the incoming request is multipart.</p></td><td><p>W-11666958</p></td></tr><tr><td><p>Multipart form-data requests are no longer rejected for content length validation unless the <strong>max</strong> and <strong>min</strong> properties are specified in the spec or the default limit size for multipart content is exceeded (256MiB). The limit of this value varies by specifying the <strong>apikit.multipart.size.limit</strong> system property (expressed in bytes).</p></td><td><p>W-11667374</p></td></tr><tr><td><p>Parsing API synced from Exchange now works correctly if there are filenames with spaces in them.</p></td><td><p>W-11687519</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
