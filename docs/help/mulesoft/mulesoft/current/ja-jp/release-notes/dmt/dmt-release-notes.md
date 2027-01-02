---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c8e01f6467077760d0d561583db8bd37b4b4d2a867a59198c4d734b82d3985dd
title: DevKit Migration Tool (DMT) Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/dmt/dmt-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/dmt/dmt-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cd7214499faeb1dac3ff706c5fe21eadd8f9563502eae321668f104e579855d8
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# DevKit Migration Tool (DMT) Release Notes

The DMT enables the migration of a connector built with DevKit that runs on Mule 3.x to a Mule 4 SDK compatible project.

## [](#1-0-0)1.0.0

**May 18, 2018**

### [](#new-features-and-enhancements)New Features and Enhancements

None

### [](#known-limitations-and-workarounds)Known Limitations and Workarounds

- `mule-devkit-maven-plugin` needs to be removed from the pom.xml file in connectors that override it.

### [](#upgrade-requirements)Upgrade Requirements

None

### [](#fixed-issues)Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 15%;">
<col style="width: 85%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DEVKIT-2260</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DMT should fail gracefully when Restcall annotations &amp; Soap Connect are used</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#0-9-1)0.9.1

**April 17, 2018**

### [](#new-features-and-enhancements-2)New Features and Enhancements

None

### [](#known-limitations-and-workarounds-2)Known Limitations and Workarounds

- `mule-devkit-maven-plugin` needs to be removed from the pom.xml file of Connectors that overrides it.

### [](#upgrade-requirements-2)Upgrade Requirements

None

### [](#fixed-issues-2)Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 15%;">
<col style="width: 85%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DMT beta fails when DevKit plugin is redefined in the extension POM</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DEVKIT-2257</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DMT: Migrate BulkOperationResult</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DEVKIT-2258</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DMT: @Transformer is not being replaced/migrated</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DEVKIT-2259</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DMT: Replace processor XMLTypes output for InputStream</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#0-9-0)0.9.0

**Mar 26, 2018**

### [](#new-features-and-enhancements-3)New Features and Enhancements

Supports:

- Processors
- Sources
- Connection Management
- Configurations
- Paged Processors
- Metadata (MetaData Objects are not migrated, manual migration to the MetadataTypes is required)
- OAuth 2
- Display Annotations
- OnException Handlers

### [](#known-limitations-and-workarounds-3)Known Limitations and Workarounds

- `mule-devkit-maven-plugin` needs to be removed from the pom.xml file in connectors that override it.

### [](#upgrade-requirements-3)Upgrade Requirements

None

## [](#see-also)See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)
- [Known Issues](https://help.salesforce.com/s/issues)