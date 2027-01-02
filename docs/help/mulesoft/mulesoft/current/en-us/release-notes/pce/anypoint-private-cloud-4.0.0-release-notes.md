---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5c20a3288824c5ae7a3b048f8285f8a4e585ed538920d0d61ccd1ca42e11dadc
title: Anypoint Platform Private Cloud Edition 4.0.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/pce/anypoint-private-cloud-4.0.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/pce/anypoint-private-cloud-4.0.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c31ba11369540be45f571d3045cad86c06ced65c0cb63a24564484d7f70af8b1
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Anypoint Platform Private Cloud Edition 4.0.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe updates to Anypoint Platform Private Cloud Edition (Anypoint Platform
PCE).

## October 31, 2024

### What’s New

- This release supports running Anypoint Platform PCE in an enterprise-ready Kubernetes cluster. The
  following Kubernetes distributions have been tested: OpenShift, Amazon EKS Anywhere (EKS-A) and
  Rancher Kubernetes Engine (RKE2). For information, see
  [Upgrading Anypoint Platform PCE 3.2.3 to 4.0](https://docs.mulesoft.com/private-cloud/latest/upgrade).

- This release supports Java 17.

- This release is compatible with Mule runtime engine versions 4.3 - 4.6. Use version 4.6 LTS to get
  the best performance from all Anypoint Platform connectors.

- The internal Identity Provider (IDP) does not support Multi-Factor Authentication (MFA). Use an
  external IDP.

- Anypoint Monitoring Visualizer (AMV) is not supported in this release.

- Anypoint Platform PCE isn’t compatible with CloudHub 2.0. In the Runtime Manager UI, under
  **Application Manager > Alerts**, the option to filter by CloudHub 2.0 doesn’t apply to Anypoint
  Platform PCE.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Compatibility with</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3.x, 4.4.x, 4.6.x with Java 8 and 11<br>4.6.x with Java 17</p></td></tr><tr><td><p>Anypoint Runtime Manager Agent</p></td><td><p>2.6.7</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.19 and later</p></td></tr></tbody></table>

## Upgrade

Upgrades to Anypoint Platform PCE 4.0 are supported only from version 3.2.3.

## See Also

- [Troubleshooting NFS Errors](https://docs.mulesoft.com/private-cloud/4.0/troubleshoot-nfs)

- [Known Issues](https://help.salesforce.com/s/issues)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
