---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dc114e8a2dc9b1073f5548e449ffd6d450b673415f333a4b6478d049561a59d3
title: Anypoint Platform Private Cloud Edition 4.0.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/pce/anypoint-private-cloud-4.0.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/pce/anypoint-private-cloud-4.0.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f8d7449b9efcd3343aae40ce76fd8962d7dbf28a95881df49df12e6ccdf62124
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Platform Private Cloud Edition 4.0.0 Release Notes

These release notes describe updates to Anypoint Platform Private Cloud Edition (Anypoint Platform PCE).

## [](#october-31-2024)October 31, 2024

### What’s New

- This release supports running Anypoint Platform PCE in an enterprise-ready Kubernetes cluster. The following Kubernetes distributions have been tested: OpenShift, Amazon EKS Anywhere (EKS-A) and Rancher Kubernetes Engine (RKE2). For information, see [Upgrading Anypoint Platform PCE 3.2.3 to 4.0](https://docs.mulesoft.com/private-cloud/latest/upgrade).
- This release supports Java 17.
- This release is compatible with Mule runtime engine versions 4.3 - 4.6. Use version 4.6 LTS to get the best performance from all Anypoint Platform connectors.
- The internal Identity Provider (IDP) does not support Multi-Factor Authentication (MFA). Use an external IDP.
- Anypoint Monitoring Visualizer (AMV) is not supported in this release.
- Anypoint Platform PCE isn’t compatible with CloudHub 2.0. In the Runtime Manager UI, under **Application Manager > Alerts**, the option to filter by CloudHub 2.0 doesn’t apply to Anypoint Platform PCE.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.x, 4.4.x, 4.6.x with Java 8 and 11<br>
4.6.x with Java 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Runtime Manager Agent</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.6.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.19 and later</p></td>
</tr>
</tbody>
</table>

## Upgrade

Upgrades to Anypoint Platform PCE 4.0 are supported only from version 3.2.3.

## [](#see-also)See Also

- [NFS エラーのトラブルシューティング](https://docs.mulesoft.com/jp/private-cloud/4.0/troubleshoot-nfs)
- [Known Issues](https://help.salesforce.com/s/issues)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)