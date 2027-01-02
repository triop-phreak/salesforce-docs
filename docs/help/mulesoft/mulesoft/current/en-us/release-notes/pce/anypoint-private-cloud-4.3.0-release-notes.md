---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ae3413b4ded0a3b8574f360530bd5a427f362ddf39af9ce234e33325a6da5f5a
title: Anypoint Platform Private Cloud Edition 4.3.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/pce/anypoint-private-cloud-4.3.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/pce/anypoint-private-cloud-4.3.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 181bedf915d30d8eec8a8d37a391c59a643ffcdbbfaf36c451c803fe998df969
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Anypoint Platform Private Cloud Edition 4.3.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe updates to Anypoint Platform Private Cloud Edition (Anypoint Platform
PCE).

## October 6, 2026

### What’s New

- You can now use Anypoint Code Builder to design, implement, and deploy Mule apps on Anypoint
  Platform PCE. You can optionally use MuleSoft Vibes skills to complete these tasks with natural
  language.

  For more information, see:

  - [Deploying Mule Applications to Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/deploy-apps)

  - [Configuring Anypoint Code Builder for Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/config-code-builder)

  - [Deploying Mule Applications Using Anypoint Code Builder](https://docs.mulesoft.com/private-cloud/latest/deploy-apps-code-builder)

- Anypoint Platform PCE now supports Kubernetes version 1.35.

- You can now use Kubernetes StorageClass mode for the platform shared filesystem, in addition to
  NFS mode. Anypoint Platform PCE can dynamically provision ReadWriteMany (RWX) shared volumes from
  a `StorageClass` you provide, so you don’t have to operate an external NFS server.

  For details, see [StorageClass Mode](https://docs.mulesoft.com/private-cloud/latest/verify-nfs#storage-class-mode) and
  [Shared Filesystem Prerequisites](https://docs.mulesoft.com/private-cloud/latest/verify-nfs).

- You can now deploy Anypoint Platform PCE services into customer-managed Kubernetes namespaces by
  using Bring Your Own Namespaces (BYONS). When you use BYONS, create the required namespaces with
  the MuleSoft labels and provide a ConfigMap that maps logical namespace names to the actual
  namespaces in your cluster.

  For more information, see
  [Installing Anypoint Platform PCE with Bring Your Own Namespaces](https://docs.mulesoft.com/private-cloud/latest/install-byons).

- Anypoint Platform PCE 4.3.0 doesn’t include the bundled Prometheus and Grafana monitoring stack.
  The Configuring Grafana Dashboards topic doesn’t apply to this version.

  When you upgrade, you can keep an existing monitoring stack, connect your own Prometheus instance,
  or remove the monitoring namespace. Contact MuleSoft Professional Services for upgrade guidance.

- Anypoint Platform PCE 4.3.0 introduces the ability to configure a custom sender email address for
  outbound SMTP alert notifications, instead of using the default system-generated address. This
  lets administrators send alert emails from a domain that matches their organization’s branding and
  email policies. Available in all Anypoint Platform PCE installation modes.

  For more information, see
  [Set a Custom Sender Address](https://docs.mulesoft.com/private-cloud/latest/access-management-SMTP#set-a-custom-sender-address).

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Compatibility with</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.6 with Java 8 and 17, 4.9 with Java 17, 4.11 with Java 17, 4.12 with Java 17</p></td></tr><tr><td><p>Anypoint Runtime Manager Agent</p></td><td><p>2.7.2 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.19 and later</p></td></tr><tr><td><p>Kubernetes</p></td><td><p>1.35.x, 1.34.x, 1.33.x, 1.32.x</p></td></tr><tr><td><p>FIPS</p></td><td><p>140-3</p></td></tr></tbody></table>

## Upgrade

Upgrades to Anypoint Platform PCE 4.3 are supported only from version 4.1.0 or later. For more
information, see [Migrating Anypoint Platform PCE v3.X to v4.X](https://docs.mulesoft.com/private-cloud/latest/upgrade).

## See Also

- [Deploying Mule Applications to Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/deploy-apps)

- [Configuring Anypoint Code Builder for Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/config-code-builder)

- [Deploying Mule Applications Using Anypoint Code Builder](https://docs.mulesoft.com/private-cloud/latest/deploy-apps-code-builder)

- [Shared Filesystem Prerequisites](https://docs.mulesoft.com/private-cloud/latest/verify-nfs)

- [Installing Anypoint Platform PCE with Bring Your Own Namespaces](https://docs.mulesoft.com/private-cloud/latest/install-byons)

- [Configuring SMTP in Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/access-management-SMTP)

- [Troubleshooting NFS Errors](https://docs.mulesoft.com/private-cloud/latest/troubleshoot-nfs)

- [Known Issues](https://help.salesforce.com/s/issues)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
