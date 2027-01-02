---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8bde5cf81932bfe5c078164b5f772d534106dec99a1a21e0cd4fe2b1cbcdcda7
title: Anypoint Runtime Fabric Command-Line Tool (rtfctl) Appliance Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-fabric/runtime-fabric-command-line-tool-release-notes-appliance.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-fabric/runtime-fabric-command-line-tool-release-notes-appliance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 266792f11e5c1b8507b470c75641aeafbf9124c62bb1603d6107d663bf776793
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Runtime Fabric Command-Line Tool (rtfctl) Appliance Release Notes

The following release notes are for Runtime Fabric Command Line Tool (`rtfctl`) appliance version: The Runtime Fabric CLI is the installation and management utility tool for your Runtime Fabric running on Kubernetes.

You must manually replace the existing rtfctl binary if the version is not an appliance version currently.

## [](#0-6-0-6-release-gravity)0.6.0-6.release-gravity

**October 4, 2023**

### What’s New

- The `rtfctl report` command now includes the Anypoint Monitoring data of Mule deployments with the option `--include-mule-monitoring-data`.

## [](#0-6-0-2-release-gravity)0.6.0-2.release-gravity

**August 4, 2023**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 70%;">
<col style="width: 30%;">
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
<p>The <code>rftctl report</code> command now includes correctly all namespaces in the report.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13797014</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>rftctl status</code> command no longer fails.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13726105</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#0-5-2-4-release-gravity)0.5.2-4.release-gravity

**July 17, 2023**

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 70%;">
<col style="width: 30%;">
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
<p>The <code>rftctl restore</code> command now works correctly for clusters.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13180067</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>rftctl status</code> command now works correctly for clusters.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13184287</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Troubleshooting Runtime Fabric with RTFCTL](https://docs.mulesoft.com/runtime-fabric/latest/troubleshoot-rtf-rtfctl)
- [Known Issues](https://help.salesforce.com/s/issues)