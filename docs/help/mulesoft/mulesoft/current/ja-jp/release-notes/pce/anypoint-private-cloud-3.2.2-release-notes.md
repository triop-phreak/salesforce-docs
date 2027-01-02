---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 08364c6408aefd464aeb3d7dfad672b0780f4526975a8cafe86686caa79e95d3
title: Anypoint Platform Private Cloud Edition 3.2.2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/pce/anypoint-private-cloud-3.2.2-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/pce/anypoint-private-cloud-3.2.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 93ea9453e60357caaafc792098548e86dc0e5e8d38f12a724708889a784ed112
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Platform Private Cloud Edition 3.2.2 Release Notes

These release notes describe updates to Anypoint Platform Private Cloud Edition.

## [](#august-2-2023)August 2, 2023

## What’s New

- This version of Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) contains security and vulnerability fixes.
- This release adds support for RHEL 8.7 and 8.8.
- This release adds support to API Console Proxy and Trusted Domains. For guidance on how to add new trusted domains, see [Trusted Domains](https://docs.mulesoft.com/private-cloud/latest/config-add-proxy-allowlist#trusted-domains).
- This release adds a 30-minute account locking after 100 failed local user login attempts.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">* VMWare</p>
<p class="tableblock">* Bare metal</p>
<p class="tableblock">* Amazon Web Services</p></td>
</tr>
</tbody>
</table>

## Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Stolon is now upgraded when you upgrade a cluster from version 3.0.x to version 3.1.x and then to 3.2.x.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13578311</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">All new environments now display correctly, and no team permission errors occur after a new install.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12063059</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">False cluster alerts for Gravity 9.0.3 and 9.0.4: etcdInsufficientMembers appear when you run the gravity status command</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This is a known issue and safe to ignore. It is fixed in PCE 3.2.3 with Gravity &gt;=v9.0.5</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14989671</p></td>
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