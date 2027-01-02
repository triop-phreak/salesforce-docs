---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a19044dc1f73458f203470b9aa92f71babc8a814d84b93aafc7dec165bf5bab5
title: APIkit for Mule 4 1.11.14 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/apikit/apikit-4.1.11.14-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/apikit/apikit-4.1.11.14-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1bd311b251634245ddb610a54c4b8e3362b21b558014deed248a0a7e14d35297
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# APIkit for Mule 4 1.11.14 Release Notes

## [](#march-6-2026)March 6, 2026

## What’s New

- This release upgrades the **org.mozilla:rhino**, **org.apache.avro:avro**, and **com.google.code.gson:gson** dependencies to address reported security vulnerabilities.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.5 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### [](#dependencies)Dependencies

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint API Console</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.6.85</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AMF</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://github.com/aml-org/amf/releases/tag/5.10.0">5.10.0</a></p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The transitive dependency <strong>org.mozilla:rhino</strong> is updated to version 1.17.15.1 to address security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20622115</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The transitive dependency <strong>org.apache.avro:avro</strong> is updated to version 1.11.5 to address security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21322583</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The direct dependency <strong>com.google.code.gson:gson</strong> is updated to version 2.12.0 to address security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21343955</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [APIkit for REST](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-for-rest)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)