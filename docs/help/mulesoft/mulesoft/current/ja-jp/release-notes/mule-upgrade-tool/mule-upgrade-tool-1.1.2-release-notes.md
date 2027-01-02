---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 00282df93108ab6fd2ebb08dfb9aa6ab53f23b31815c87fda8a408c7bedb60ea
title: Mule Upgrade Tool 1.1.2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/mule-upgrade-tool/mule-upgrade-tool-1.1.2-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/mule-upgrade-tool/mule-upgrade-tool-1.1.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 67048de6f31b2a1ef7cbf955732dc7f9fe297cb0ac5f969c8429f6179f3750c1
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Mule Upgrade Tool 1.1.2 Release Notes

The Mule upgrade tool is a command line utility for updating and upgrading standalone instances of the Mule 4 runtime engine that are hosted on-premises. The tool can upgrade any supported Mule 4 version (minor, patch, or patch update versions) to a new version.

MuleSoft recommends upgrading to the latest version of Mule.

To incorporate the latest changes and bug fixes, MuleSoft also recommends using the latest version of the tool.

## [](#september-15-2023)September 15, 2023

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
<p>Custom config files under <code>${MULE_HOME}/conf/</code> are no longer incorrectly deleted when one or more patches are applied.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13164828</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Mule Upgrade Tool](https://docs.mulesoft.com/mule-runtime/latest/mule-upgrade-tool)
- [Known Issues](https://help.salesforce.com/s/issues)