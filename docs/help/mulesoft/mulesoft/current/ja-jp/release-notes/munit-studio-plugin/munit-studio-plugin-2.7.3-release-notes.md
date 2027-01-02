---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bdd70627f038a783d4d992437432f717c3fe9475d0628a2de3c2822384ff764e
title: MUnit Anypoint Studio Plugin 2.7.3 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/munit-studio-plugin/munit-studio-plugin-2.7.3-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/munit-studio-plugin/munit-studio-plugin-2.7.3-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2d715b47bf50843c80e95d672a489d588cbaef54355989cc240dc9c5654de0e2
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MUnit Anypoint Studio Plugin 2.7.3 Release Notes

The MUnit Anypoint Studio Plugin is a plugin that enables you to run MUnit tests from Anypoint Studio. It also enables you to use the MUnit Test Recorder in Studio.

## [](#july-29-2021)July 29, 2021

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.10.0 and later</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>groupId</code> paremeter from the plugins used to build the projects no longer use a property placeholder.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MUSP-995</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed the plugin’s metadata description shown in Studio.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MUSP-994</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio no longer throws errors if <code>org.mule.weave.assertions</code> is not declared in pom file.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MUSP-990</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed an issue that prevented MUnit from working if no previous Run configurations existed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">STUDIO-16448</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)