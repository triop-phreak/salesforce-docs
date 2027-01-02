---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6b4fbe52613282fdbb1622fd1175c0553c00aeee72ab436b47534ed5c6ff9e1b
title: Anypoint Platform Private Cloud Edition 3.2.3 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/pce/anypoint-private-cloud-3.2.3-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/pce/anypoint-private-cloud-3.2.3-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2bcbfe29176ecd325c79edff22f699f2636550d47d8a839204133610f70600a9
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Platform Private Cloud Edition 3.2.3 Release Notes

These release notes describe updates to Anypoint Platform Private Cloud Edition.

## [](#march-1-2024)March 1, 2024

## What’s New

- This version of Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) contains security and vulnerability fixes.
- This release adds support for RHEL 8.9, 8.10, 9.0, 9.2, and 9.3.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">* 3.9.x and 4.1.x with Java 8</p>
<p class="tableblock">* 4.2.x, 4.3.0, 4.4.0, and 4.5.0 with Java 8 and 11</p>
<p class="tableblock">* 4.6.0 with Java 8 and 11</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Pithos CPU and memory resources limit is increased.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14331382</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cassandra is bumped to 4.0.11.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14497055</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Periods in usernames for LDAP-sourced accounts are now allowed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14288980</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NPM start-up errors no longer occur in many services.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14601803</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Didactic issues no longer occur in Access Management.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14628545</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PCE 3.2.2 install and upgrade no longer fails.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15132469</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Gravity no longer displays alerts if they are <code>info</code> level only.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14989671</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgrades from 3.2 versions with AMV Add-on get stuck waiting for <code>dias-prov-k8s-am-influxdb-comp-data</code> pods to come up</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Rollback <code>dias-prov-k8s-am-influxdb-comp-data</code> helm release to unblock pods in <em>Pending</em> status.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15346023</p></td>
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