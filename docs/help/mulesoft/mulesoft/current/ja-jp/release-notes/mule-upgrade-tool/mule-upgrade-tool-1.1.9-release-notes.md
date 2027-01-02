---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b947b5a08fc0c54a90bd552b965d2c5108732839af0b0d9c99e435ba8861f845
title: Mule Upgrade Tool 1.1.9 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/mule-upgrade-tool/mule-upgrade-tool-1.1.9-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/mule-upgrade-tool/mule-upgrade-tool-1.1.9-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0eed1c0dcdbc3e536a45275625b02ac00fefe9584794f3f5e24da44b4b01587b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Mule Upgrade Tool 1.1.9 Release Notes

The Mule upgrade tool is a command line utility for updating and upgrading standalone instances of the Mule 4 runtime engine that are hosted on-premises. The tool can upgrade any supported Mule 4 version (minor, patch, or patch update versions) to a new version.

MuleSoft recommends upgrading to the latest version of Mule.

To incorporate the latest changes and bug fixes, MuleSoft also recommends using the latest version of the tool.

## [](#september-23-2026)September 23, 2026

### Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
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
<p><code>wrapper-additional.conf</code> is now regenerated after an upgrade.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23159037</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule distribution paths with spaces and relative paths now work as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21964600</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Obsolete unzipped server-plugin directories are now removed during an upgrade.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24212237</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Mule Upgrade Tool](https://docs.mulesoft.com/mule-runtime/latest/mule-upgrade-tool)
- [Known Issues](https://help.salesforce.com/s/issues)