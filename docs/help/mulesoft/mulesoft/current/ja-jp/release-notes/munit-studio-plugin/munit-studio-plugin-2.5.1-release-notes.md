---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1562bfb6da285883518256458034a32778e624002ff90baca4a94544c5ee0df7
title: MUnit Studio Plugin 2.5.1 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/munit-studio-plugin/munit-studio-plugin-2.5.1-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/munit-studio-plugin/munit-studio-plugin-2.5.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6a326524cbdb41b675daeb345e9f861cd8a26a68545daf3343b07a904a002b10
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MUnit Studio Plugin 2.5.1 Release Notes

**June 1, 2020**

This releases focuses on bug fixes.

## [](#compatibility)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4.3.0 or higher.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio 7.5.0 or higher.</p></td>
</tr>
</tbody>
</table>

## [](#known-issues)Known Issues

- Modifying an existing Mock processor in your canvas might duplicate the XML code of that processor.

## [](#fixed-issues)Fixed Issues

- Added support for custom VM arguments for the test recorder.
- Removed options to record tests for flows inside the `src/test/munit` directory.
- Removed unnecessary `api/` value from the `raml` attribute in APIkit.
- Console logs are no longer deleted after you cancel a test record, or after the test recorder finishes recording your flow.
- Fixed issue that prevented Studio from using the same parameterization configuration, if a previous configuration already existed for a project.

## [](#support)Support

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)