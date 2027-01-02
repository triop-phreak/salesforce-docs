---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c7387b9588ae66fffdc90f94854a1122be8692b701cac1db73c0a1481be81528
title: Anypoint Runtime Manager Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-monthly-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-monthly-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b873a9460ca3fee484155ee347e5bc1a4393938251b9ba5aaf0882f27328abb8
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Runtime Manager Release Notes

This document describes new features and enhancements, known limitations, issues, and fixes in Anypoint Runtime Manager.

## [](#august-2021)August 2021

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed a UI issue that caused the <strong>Use persistent object store</strong> checkbox to be deselected when applying changes.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-21862</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed a UI issue in which the <strong>Edit Application</strong> page for Anypoint Runtime Fabric applications was not loading properly on slow networks, causing fields to return to default values.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-21967</p></td>
</tr>
</tbody>
</table>

## [](#june-2021)June 2021

### [](#whats-new)What’s New

- When deploying new apps or redeploying existing apps to Anypoint Runtime Fabric, Runtime Manager now selects the latest date patch of the Mule runtime version, if applicable, by default.
    
    During the grace period, you can select earlier date patches until they are no longer available. If you select an earlier date patch, and make any subsequent changes to that application, you might be required to update it to a later date patch.
    
    For more information, see [Mule Runtime Patch Updates for Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/runtime-patch-updates).

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)