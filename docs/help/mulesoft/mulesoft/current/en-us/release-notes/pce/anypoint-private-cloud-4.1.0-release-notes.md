---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8347b89f7029c9303dbf7dc6fb17a096820adc0670bf83822cd723789a6c450b
title: Anypoint Platform Private Cloud Edition 4.1.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/pce/anypoint-private-cloud-4.1.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/pce/anypoint-private-cloud-4.1.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6591ba6190afede3024a5854053888cb11c84bee07b2cf3122357d51b2849e9f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Anypoint Platform Private Cloud Edition 4.1.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe updates to Anypoint Platform Private Cloud Edition (Anypoint Platform
PCE).

## July 17, 2025

### What’s New

- Anypoint Platform PCE now supports installation on any Kubernetes cluster, regardless of the
  number of nodes, and can be co-located with other Mule applications on a shared Kubernetes
  cluster.

- The Anypoint Platform PCE installation time is reduced by 60 percent.

- You can install Anypoint Platform PCE on FIPS-enabled hosts and FIPS-enabled Kubernetes clusters.

- Anypoint Platform PCE services now have Horizontal Pod Autoscaling (HPA) enabled, allowing for
  dynamic scaling to manage peak workloads.

- Mitigation of CAT-I STIGS for services addressed and resolved critical CAT-I STIGS for Anypoint
  Platform PCE Mule applications.

- Anypoint Platform PCE 4.1 installation is tested and validated on various Kubernetes
  distributions, including Rancher RKE2, OpenShift, and AWS-EKS.

- You can
  [upload custom policies and publish assets to Exchange using the Maven client](https://docs.mulesoft.com/private-cloud/latest/custom-policies).

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Compatibility with</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.6.x and 4.7.x with Java 8, 11, and 17</p></td></tr><tr><td><p>Anypoint Runtime Manager Agent</p></td><td><p>2.6.7</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.19 and later</p></td></tr><tr><td><p>Kubernetes</p></td><td><p>1.32.x and 1.31.x</p></td></tr></tbody></table>

## Upgrade

Upgrades to Anypoint Platform PCE 4.1 are supported only from version 3.2.3 or higher.

## See Also

- [Troubleshooting NFS Errors](https://docs.mulesoft.com/private-cloud/4.1/troubleshoot-nfs)

- [Known Issues](https://help.salesforce.com/s/issues)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
