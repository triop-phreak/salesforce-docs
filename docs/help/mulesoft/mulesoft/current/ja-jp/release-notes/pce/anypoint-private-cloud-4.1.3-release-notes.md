---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 954abc2ff8cc68d9a5cb5a7eac5d50e24cc293c766bba036367a89fe741c1c25
title: Anypoint Platform Private Cloud Edition 4.1.3 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/pce/anypoint-private-cloud-4.1.3-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/pce/anypoint-private-cloud-4.1.3-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8941bdfaad0f8f46f542cd423674b555135a7f13e6d261d5b785df161776c57b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Platform Private Cloud Edition 4.1.3 Release Notes

These release notes describe updates to Anypoint Platform Private Cloud Edition (Anypoint Platform PCE).

## [](#november-24-2025)November 24, 2025

### What’s New

- You can now deploy Anypoint Platform PCE 4.1.3 on the Red Hat Openshift platform with FIPS enabled.
- These Mule 4.9 connectors are also validated in the Anypoint Platform PCE 4.1.3 environment:
    
    - [A2A Connector](https://docs.mulesoft.com/a2a-connector/latest/)
    - [MCP Connector](https://docs.mulesoft.com/mcp-connector/latest/)
    - [MuleSoft AI Chain Connector](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/)
    - [MuleSoft Inference Connector](https://docs.mulesoft.com/mulesoft-inference-connector/latest/)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6 with Java 8 ,11 and 17, 4.9 with Java 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Runtime Manager Agent</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.6.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.19 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.33, 1.32.x, 1.31.x</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager now connects successfully to Access Management in FIPS-enabled OpenShift environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20062877</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Access Management now successfully issues authentication tokens in FIPS-enabled OpenShift environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19995052</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The platform-message-service pods now start successfully in FIPS-enabled OpenShift and RKE2 environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19976892</p></td>
</tr>
</tbody>
</table>

## Upgrade

Upgrades to Anypoint Platform PCE 4.1 are supported only from version 3.2.3 or later.

## [](#see-also)See Also

- [NFS エラーのトラブルシューティング](https://docs.mulesoft.com/jp/private-cloud/4.1/troubleshoot-nfs)
- [Known Issues](https://help.salesforce.com/s/issues)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)