---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f179e97350f37ae4a6d2251950d5684986d355848916194c62fad3dcb44b3bb1
title: Anypoint Platform Private Cloud Edition 4.1.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/pce/anypoint-private-cloud-4.1.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/pce/anypoint-private-cloud-4.1.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 01be4c22c4768b9878ae221ec56dc5a738cdfadee9584512b08bb33c782190d3
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Platform Private Cloud Edition 4.1.0 Release Notes

These release notes describe updates to Anypoint Platform Private Cloud Edition (Anypoint Platform PCE).

## [](#july-17-2025)July 17, 2025

### What’s New

- Anypoint Platform PCE now supports installation on any Kubernetes cluster, regardless of the number of nodes, and can be co-located with other Mule applications on a shared Kubernetes cluster.
- The Anypoint Platform PCE installation time is reduced by 60 percent.
- You can install Anypoint Platform PCE on FIPS-enabled hosts and FIPS-enabled Kubernetes clusters.
- Anypoint Platform PCE services now have Horizontal Pod Autoscaling (HPA) enabled, allowing for dynamic scaling to manage peak workloads.
- Mitigation of CAT-I STIGS for services addressed and resolved critical CAT-I STIGS for Anypoint Platform PCE Mule applications.
- Anypoint Platform PCE 4.1 installation is tested and validated on various Kubernetes distributions, including Rancher RKE2, OpenShift, and AWS-EKS.
- You can [upload custom policies and publish assets to Exchange using the Maven client](https://docs.mulesoft.com/private-cloud/latest/custom-policies).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.x and 4.7.x with Java 8, 11, and 17</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">1.32.x and 1.31.x</p></td>
</tr>
</tbody>
</table>

## Upgrade

Upgrades to Anypoint Platform PCE 4.1 are supported only from version 3.2.3 or higher.

## [](#see-also)See Also

- [NFS エラーのトラブルシューティング](https://docs.mulesoft.com/jp/private-cloud/4.1/troubleshoot-nfs)
- [Known Issues](https://help.salesforce.com/s/issues)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)