---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a1f83c33f9cf297e5f89c2e4c1abe37d44472246152fd8346305631c3dd438c7
title: Anypoint Platform Private Cloud Edition 4.2.1 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/pce/anypoint-private-cloud-4.2.1-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/pce/anypoint-private-cloud-4.2.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 90799d6c31b4505e2fcf1b8bf12498f5f616303c691f16bde0e108e3bb52fe97
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Platform Private Cloud Edition 4.2.1 Release Notes

These release notes describe updates to Anypoint Platform Private Cloud Edition (Anypoint Platform PCE).

## [](#july-20-2026)July 20, 2026

### What’s New

- Anypoint Platform PCE now supports Mule Runtime 4.12 Edge, enabling you to deploy and manage applications on the latest Mule runtime version.
- Anypoint PCE 4.2.1 introduces the ability to install the platform with non-admin privileges, providing greater flexibility and enhanced security alignment when deploying in shared environments.
- Anypoint Platform PCE now supports Direct Telemetry Streaming, which enables telemetry data to stream directly from the Mule runtime engine to the Anypoint Monitoring stack without intermediate aggregation.
- Anypoint Platform PCE now supports Dual Ingestion, enabling you to run both the legacy Anypoint Monitoring stack and the new OpenTelemetry Direct Telemetry Stream simultaneously during migration.
- Anypoint Platform PCE now provides expanded OpenTelemetry support for Mule runtime monitoring metrics, including JVM statistics, flow execution metrics, and connector metrics.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6 with Java 8 and 11, 4.9 with Java 17, 4.11 with Java 17, 4.12 Edge with Java 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Runtime Manager Agent</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.7.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.19 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.34, 1.33.x, 1.32.x</p></td>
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
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Creating or publishing a new API asset no longer fails with a <code>400 Bad Request</code> error caused by an invalid environment API ID format.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22731971</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unsupported components such as Anypoint Monitoring and Visualizer no longer appear as selectable options when configuring scopes for Connected Apps.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22607265</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">After upgrading from Anypoint PCE 3.2.5 to 4.2.x using the backup and restore process, the monitoring dashboard no longer fails to load with a <code>502 Bad Gateway</code> error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22210600, W-22253905</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When performing a backup and restore on an Anypoint PCE 4.2 cluster, Anypoint Monitoring and Visualizer no longer fail to generate metrics with a <code>500 Internal Server Error</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22253939</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Adding or modifying a login disclaimer in Access Management no longer fails with a <code>500 Internal Server Error</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23032790</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Platform backup and restore on an Anypoint PCE 4.2.x cluster no longer fails with a <code>Forbidden</code> error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23094469</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Trusted Domains page in Access Management no longer returns a <code>404 Not Found</code> error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23035185</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When deploying an application to a hybrid server for the first time, custom properties no longer disappear during initial deployment.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22287104</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When creating or publishing a new API asset in API Manager, the operation no longer fails with a 400 Bad Request error regarding the <code>environmentApiId</code> format.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23076590</p></td>
</tr>
</tbody>
</table>

## Upgrade

In-place upgrades to Anypoint Platform PCE 4.2.1 are supported only from version 4.1.1 or later.

## [](#see-also)See Also

- [Troubleshooting NFS Errors](https://docs.mulesoft.com/private-cloud/latest/troubleshoot-nfs)
- [Known Issues](https://help.salesforce.com/s/issues)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)