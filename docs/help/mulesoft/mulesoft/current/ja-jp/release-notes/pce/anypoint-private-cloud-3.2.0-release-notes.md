---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cca222ad70e34c4c0527409bfdb8f939cda2b0658657de6336db83b968f5b191
title: Anypoint Platform Private Cloud Edition 3.2.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/pce/anypoint-private-cloud-3.2.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/pce/anypoint-private-cloud-3.2.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f697fa1181f0b8735ba0c0a60faf611529065cd16d91e0acafc08c0e0a651f45
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Platform Private Cloud Edition 3.2.0 Release Notes

These release notes describe updates to Anypoint Platform Private Cloud Edition.

## [](#january-17-2023)January 17, 2023

## What’s New

This version of Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) contains security and vulnerability fixes, accessibility improvements, and the following features and enhancements:

- API Platform
    
    - Support for OAS 3.0.
- Access Management
    
    - Support for multiple external identity providers (IdPs).

See [Features Shipped with Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/#features-shipped-with-anypoint-platform-pce-version-3-2) for details on component versions.

## Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Compatibility with</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.x, 4.1.x, 4.2.x, 4.3.0, 4.4.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Runtime Manager Agent</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.7 through 1.9.x, 2.1.x and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.15 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Infrastructure</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">* VMWare
* Bare metal
* Amazon Web Services</p></td>
</tr>
</tbody>
</table>

## Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When you add dependencies to a project in Studio, Studio does not display available modules from Exchange.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">To see available modules, search directly from Exchange.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AOP-3771</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Organization names cannot start with <code>api</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This is a known issue that affects API Manager functionality. Do not start organization names with <code>api</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N/A</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Design Center DB Migrations attempts to connect to an external source on an isolated environment.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N/A</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12506348</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Stolon is not upgraded when you upgrade a cluster from version 3.0.x to version 3.1.x and then to 3.2.x.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Before upgrading to 3.2.0, remove the <code>stolon-upgrade-pg11</code> secret and <code>configmap</code> files if they exist.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13578311</p></td>
</tr>
</tbody>
</table>

## Upgrade

Upgrades are supported from PCE 3.1.x.

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [NFS エラーのトラブルシューティング](https://docs.mulesoft.com/jp/private-cloud/3.2/troubleshoot-nfs)
- [Known Issues](https://help.salesforce.com/s/issues)