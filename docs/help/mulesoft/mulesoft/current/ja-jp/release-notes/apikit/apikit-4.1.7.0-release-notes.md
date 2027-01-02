---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 890a9041b7611f190e68fdae2629cc096bf637a731937e4e3c4bbfa7aa0d8979
title: APIkit for Mule 4 1.7.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.7.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.7.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bc6c338ca2aaf60cc5e02dc2b67e427499c42e57448d5fcfd4e493a75511f3d7
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for Mule 4 1.7.0 Release Notes

## [](#september-26-2022)September 26, 2022

## What’s New

- This release fixes bugs and updates dependencies.

## Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.5 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.2 and later</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 1. Dependency</caption>
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint API Console</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.6.30</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.2 and later</p></td>
</tr>
</tbody>
</table>

## Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>APIkit Router</strong> no longer requires to quote query parameters if the type is defined as a union of repeatable strings and the value has only digits.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11210718</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Multipart form validation now throws an exception if a required parameter is not sent.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11234660</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector no longer throws an <strong>OutOfMemory</strong> error when validating a part of a multipart request defined as an array of <strong>file</strong> types.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11669811</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The result of <strong>RequestValidator</strong> now returns the correct content length when the incoming request is multipart.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11666958</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Multipart form-data requests are no longer rejected for content length validation unless the <strong>max</strong> and <strong>min</strong> properties are specified in the spec or the default limit size for multipart content is exceeded (256MiB). The limit of this value varies by specifying the <strong>apikit.multipart.size.limit</strong> system property (expressed in bytes).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11667374</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parsing API synced from Exchange now works correctly if there are filenames with spaces in them.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11687519</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)