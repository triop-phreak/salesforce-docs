---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e7abba75406d492799ee2190b235e2c30f71c6d3be43b3af43aa0e4ab0f904cd
title: Anypoint Runtime Fabric 1.x.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-fabric/runtime-fabric-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-fabric/runtime-fabric-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ba0d0fee2fd45abdcfe15f8585a1eb947cbc2114b34973b3d623b53171da1685
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Anypoint Runtime Fabric 1.x.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The following are release notes for Runtime Fabric v1.x.x.

The latest downloadable package versions are displayed in the **Runtime Fabric downloads** page,
located in Anypoint Runtime Manager in the **Runtime Fabrics** tab. A link to each package’s release
notes is provided.

For additional information on cluster-level component (installer package) upgrades, refer to
[Anypoint Runtime Fabric Installer Release Notes](https://docs.mulesoft.com/release-notes/runtime-fabric/runtime-fabric-installer-release-notes). Make sure
to perform a cluster-level component upgrade if a new version of the installer package is available.
Refer to [Upgrade Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/upgrade-index) for more information.

Complete Runtime Fabric documentation is available at
[Anypoint Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/) documentation.

> [!NOTE] Starting September 2022, agent releases for Runtime Fabric appliance distributions will
> continue on the v1.x.x line. Runtime Fabric agent releases on the v2.0.0 line apply only to
> partner platforms (both Kubernetes and VMs/Bare Metal).

> [!NOTE] Runtime Fabric agent 1.13.112 and later should only be used with (rtf-installer) versions
> 2.0.1661808686-2ff0e92 or later.

## 1.13.133

**June 30, 2023**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>This release includes several security fixes.</p></div></div></td><td><div><div><p>W-12692341</p></div></div></td></tr><tr><td><div><div><p>The Applications dashboard now automatically picks up a series of values and updates the dashboard view correctly.</p></div></div></td><td><div><div><p>W-12975095</p></div></div></td></tr></tbody></table>

## 1.13.112

**January 23, 2023**

### What’s New

- The use of custom Log4j appenders is now disabled by default in Runtime Fabric. See
  [Integrating with Your Logging System Using Log4j](https://docs.mulesoft.com/runtime-fabric/latest/use-log4j-appender)
  for more information on enabling and using Log4j appenders.

- This release includes security fixes.

- Updated dependencies for
  [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):

  - agent version: `mulesoft/rtf-agent:v1.13.112`

  - coreAction: `mulesoft/rtf-core-actions:v1.0.48`

  - monitoringSidecar: `mulesoft/dias-anypoint-monitoring-sidecar:v1.3.62`

  - clusterOps: `mulesoft/rtf-cluster-ops:v1.2.5`

  - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:v1.2.74`

  - appInit: `mulesoft/rtf-app-init:v1.0.76`

  - persistenceGateway: `mulesoft/rtf-object-store:v1.0.102`

  - nginx: `mulesoft/base-image-nginx-1.21.1:v1.2.15`

  - resourceFetcher: `mulesoft/rtf-resource-fetcher:v1.0.92`

  - rtfDaemon: `mulesoft/rtf-daemon:v1.0.76`

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>This release contains security fixes.</p></div></div></td><td><div><div><p>W-12082836</p></div></div></td></tr><tr><td><div><div><p>Grafana dashboards no longer show inaccurate data for application graphs.</p></div></div></td><td><div><div><p>W-11431389</p></div></div></td></tr><tr><td><div><div><p>Agent disconnect issue no longer occurs after upgrading to the latest version.</p></div></div></td><td><div><div><p>W-12042544</p></div></div></td></tr><tr><td><div><div><p>Edge in Runtime Fabric gravity appliance now initializes in http-only mode.</p></div></div></td><td><div><div><p>W-12101525</p></div></div></td></tr><tr><td><div><div><p>The core pricing metrics error <code>disabled due to missing asset_id configuration</code> no longer occurs in Runtime Fabric.</p></div></div></td><td><div><div><p>W-13136267</p></div></div></td></tr><tr><td><div><div><p>Monitoring sidecar no longer produces error logs.</p></div></div></td><td><div><div><p>W-11559681</p></div></div></td></tr></tbody></table>

## 1.13.91

**November 17, 2022**

### What’s New

- You can now use a Log4j appender to integrate your logging system with applications deployed to
  Runtime Fabric.

- You can now dynamically apply log levels when deploying apps on Runtime Fabric.

- This release upgrades Fluent Bit to version 1.2.83 for external log forwarding.

- This release includes security fixes.

- Updated dependencies for installing and managing Runtime Fabric with a local registry:

  - agent version: `mulesoft/rtf-agent:v1.13.91`

  - coreAction: `mulesoft/rtf-core-actions:v1.0.44`

  - monitoringSidecar: `mulesoft/dias-anypoint-monitoring-sidecar:v1.3.40`

  - clusterOps: `mulesoft/rtf-cluster-ops:v1.2.2`

  - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:v1.2.75`

  - appInit: `mulesoft/rtf-app-init:v1.0.73`

  - persistenceGateway: `mulesoft/rtf-object-store:v1.0.98`

  - nginx: `mulesoft/base-image-nginx-1.21.1:v1.2.9`

  - resourceFetcher: `mulesoft/rtf-resource-fetcher:v1.0.88`

  - rtfDaemon: `mulesoft/rtf-daemon:v1.0.70`

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Description</th><th>Issue</th></tr></thead><tbody><tr><td><div><div><p>This release contains a security fix.</p></div></div></td><td><div><div><p>W-12045345</p></div></div></td></tr><tr><td><div><div><p>The Runtime Fabric agent no longer reports an OOM Killer process.</p></div></div></td><td><div><div><p>W-11558741</p></div></div></td></tr><tr><td><div><div><p>Persistence gateway pod replicas are no longer incorrectly scheduled on the same node.</p></div></div></td><td><div><div><p>W-10867273</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>This upgrade includes a runtime log format change which may impact Anypoint Monitoring log forwarding.</p></div></div></td><td><div></div></td><td><div><div><p>W-12082202</p></div></div></td></tr></tbody></table>

## 1.13.54

**August 3, 2022**

### What’s New

- This release adds supports for Kubernetes version 1.23 on Microsoft Azure Kubernetes Service
  (AKS).

- This release upgrades Fluent Bit to version 1.8.14 for external log forwarding.

- Reported security vulnerabilities are now fixed.

- Updated dependencies for
  [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):

  - agent version: `mulesoft/rtf-agent:v1.13.54`

  - coreAction: `mulesoft/rtf-core-actions:v1.0.30`

  - monitoringSidecar: `mulesoft/dias-anypoint-monitoring-sidecar:v1.3.26`

  - clusterOps: `mulesoft/rtf-cluster-ops:v1.1.63`

  - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:v1.2.61`

  - appInit: `mulesoft/rtf-app-init:v1.0.51`

  - persistenceGateway: `mulesoft/rtf-object-store:v1.0.74`

  - nginx: `mulesoft/base-image-nginx-1.21.1:v1.1.37`

  - resourceFetcher: `mulesoft/rtf-resource-fetcher:v1.0.71`

  - rtfDaemon: `mulesoft/rtf-daemon:v1.0.51`

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Description</th><th>Issue</th></tr></thead><tbody><tr><td><div><div><p>The Runtime Fabric agent no longer restarts after an upgrade because of a WebSocket connection failure.</p></div></div></td><td><div><div><p>W-11217136</p></div></div></td></tr><tr><td><div><div><p>Runtime Fabric services running in EKS clusters now refresh service tokens as expected.</p></div></div></td><td><div><div><p>W-11188620</p></div></div></td></tr><tr><td><div><div><p>This release contains security fixes for Runtime Fabric components.</p></div></div></td><td><div><div><p>W-11302288</p></div></div></td></tr></tbody></table>

### Kubernetes Support

This version of Runtime Fabric on Self-Managed Kubernetes supports the following Kubernetes
versions:

- 1.19.x

- 1.20.10 or later patch versions on 1.20.x

- 1.21.3 or later patch versions on 1.21.x

- 1.22.x

- 1.23.x (on AKS only)

## 1.13.6

**June 2, 2022**

### What’s New

- Updated dependencies for
  [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):

  - agent version: `mulesoft/rtf-agent:v1.13.6`

  - appInit: `mulesoft/rtf-app-init:v1.0.51`

  - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:v1.2.49`

  - resourceFetcher: `mulesoft/rtf-resource-fetcher:v1.0.59`

  - nginx: `mulesoft/base-image-nginx-1.21.1:v1.1.29`

  - monitoringSidecar: `mulesoft/dias-anypoint-monitoring-sidecar:v1.3.20`

  - clusterOps: `mulesoft/rtf-cluster-ops:v1.1.48`

  - coreAction: `mulesoft/rtf-core-actions:v1.0.21`

  - persistenceGateway: `mulesoft/rtf-object-store:v1.0.61`

  - rtfDaemon: `mulesoft/rtf-daemon:v1.0.29`

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Description</th><th>Issue</th></tr></thead><tbody><tr><td><div><div><p>Nodes no longer show incorrect CPU values after an upgrade to 1.13.6 or later.</p></div></div></td><td><div><div><p>W-11227257</p></div></div></td></tr></tbody></table>

## 1.13.0

**May 24, 2022**

### What’s New

- You can now use Helm to install and upgrade Runtime Fabric on Self-Managed Kubernetes. Refer to
  [Installing Runtime Fabric on Self-Managed Kubernetes Using Helm](https://docs.mulesoft.com/runtime-fabric/latest/install-helm)
  for instructions.

  Note that Helm upgrades are not available for existing installations that used the `rtfctl`
  command line tool.

- This release adds support for Kubernetes version 1.22.x for Runtime Fabric on Self-Managed
  Kubernetes. This Kubernetes version
  [removes several deprecated APIs](https://kubernetes.io/docs/reference/using-api/deprecation-guide/#v1-22).
  See [Kubernetes Support](#kubernetes-support) for a full list of supported Kubernetes versions.

- Updated dependencies for
  [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):

  - agent version: `mulesoft/rtf-agent:v1.13.0`

  - appInit: `mulesoft/rtf-app-init:v1.0.51`

  - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:v1.2.49`

  - resourceFetcher: `mulesoft/rtf-resource-fetcher:v1.0.59`

  - nginx: `mulesoft/base-image-nginx-1.21.1:v1.1.29`

  - monitoringSidecar: `mulesoft/dias-anypoint-monitoring-sidecar:v1.3.20`

  - clusterOps: `mulesoft/rtf-cluster-ops:v1.1.48`

  - coreAction: `mulesoft/rtf-core-actions:v1.0.21`

  - persistenceGateway: `mulesoft/rtf-object-store:v1.0.61`

  - rtfDaemon: `mulesoft/rtf-daemon:v1.0.29`

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Description</th><th>Issue</th></tr></thead><tbody><tr><td><div><div><p>The <code>rtfctl backup</code> command for Runtime Fabric on VMs / Bare Metal, now correctly backs up <code>ClusterRole</code> and <code>ClusterRoleBinding</code> for the external log forwarder.</p></div></div></td><td><div><div><p>W-10760181</p></div></div></td></tr><tr><td><div><div><p>This release corrects an issue in which the control plane reported a mismatch in agent versions.</p></div></div></td><td><div><div><p>W-10985884</p></div></div></td></tr><tr><td><div><div><p>This release contains security fixes for all Runtime Fabric components.</p></div></div></td><td><div><div><p>N/A</p></div></div></td></tr><tr><td><div><div><p>This release adds TCP keep-alive processing to ingress inbound connections.</p></div></div></td><td><div><div><p>W-10818442</p></div></div></td></tr><tr><td><div><div><p>Anypoint Security Edge logs are now written to both file and stdout.</p></div></div></td><td><div><div><p>W-11037800</p></div></div></td></tr><tr><td><div><div><p>Anypoint Security Edge logs are now rotated.</p></div></div></td><td><div><div><p>W-11037810</p></div></div></td></tr></tbody></table>

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>If you plan to rollback to a version earlier than 1.13.0, and you have Anypoint Monitoring log forwarder enabled, you must disable it before you trigger the rollback. You can re-enable it after the rollback completes.</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>N/A</p></div></div></td></tr></tbody></table>

### Kubernetes Support

This version of Runtime Fabric on Self-Managed Kubernetes supports the following Kubernetes
versions:

- 1.19.x

- 1.20.10 or later patch versions on 1.20.x

- 1.21.3 or later patch versions on 1.21.x

- 1.22.x

## See Also

- [Troubleshooting Runtime Fabric with RTFCTL](https://docs.mulesoft.com/runtime-fabric/latest/troubleshoot-rtf-rtfctl)

- [Known Issues](https://help.salesforce.com/s/issues)
