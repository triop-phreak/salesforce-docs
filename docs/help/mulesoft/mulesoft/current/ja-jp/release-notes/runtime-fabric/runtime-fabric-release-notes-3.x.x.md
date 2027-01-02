---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 38a28f402f059d68e132166e11e6fe854a4056949a78b0a43f954cef8792b113
title: Anypoint Runtime Fabric 3.x.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-fabric/runtime-fabric-release-notes-3.x.x.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-fabric/runtime-fabric-release-notes-3.x.x
source_site: docs.mulesoft.com
content_type: documentation
content_hash: abbee95f473b903fa507fe76cd0cf8abcafa24c6f7d6bfb5ca83f2580a1312bf
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Runtime Fabric 3.x.x Release Notes

These are the release notes for Runtime Fabric v3.x.x.

For the complete Runtime Fabric documentation, refer to [Anypoint Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/).

To maintain compatibility and system integrity, customers using a private registry must synchronize the `rtf-mule-actions` image, refer to [Runtime Fabric Mule Action Image Synchronization](https://docs.mulesoft.com/jp/release-notes/runtime-fabric/runtime-fabric-rtf-mule-action) for details.

This table shows Kubernetes supported versions:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">K8s version</th>
<th class="tableblock halign-left valign-top">Upstream K8s GA</th>
<th class="tableblock halign-left valign-top">Runtime Fabric Support GA</th>
<th class="tableblock halign-left valign-top">Runtime Fabric Support EOL</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.37</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">End of December 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric support of 1.41</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.36</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">April 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric support of 1.40</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.35</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">December 2025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">July 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric support of 1.39</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.34</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">August 2025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">March 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric support of 1.38</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.33</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">April 2025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric support of 1.37</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.32</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">December 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric support of 1.36</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.31</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">August 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">January 2025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric support of 1.35</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.30</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">May 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric support of 1.34</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.29</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">December 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2025</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.28</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">August 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">March 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2025</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.27</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">April 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">November 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">January 2025</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.26</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">December 2022</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">May 2024</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.25</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">August 2022</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">May 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2024</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.24</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">May 2022</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">January 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2024</p></td>
</tr>
</tbody>
</table>

## [](#3-0-41102)3.0.41102

**November 19, 2026**

### What’s New

- Third-party dependencies are upgraded to address reported security vulnerabilities. There are no API or behavioral changes.
- Anypoint Controller now supports declarative rolling restarts. Changing `spec.lifecycle.restartGeneration` on a Mule app triggers one rolling restart of the app.
    
    For more information, refer to [Restart a Mule Application](https://docs.mulesoft.com/runtime-fabric/latest/deploy-mule-app-anypoint-controller#restart-a-mule-application).
- These dependencies are updated for [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):
    
    - agent version: `mulesoft/rtf-agent:3.0.41102`
    - coreAction: `mulesoft/rtf-core-actions:1.0.10500`
    - clusterOps: `mulesoft/rtf-cluster-ops:2.0.19300`
    - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:1.4.11200`
    - appInit: `mulesoft/rtf-app-init:1.0.12800`
    - persistenceGateway: `mulesoft/rtf-object-store:1.0.15300`
    - resourceFetcher: `mulesoft/rtf-resource-fetcher:1.0.22000`
    - rtfDaemon: `mulesoft/rtf-daemon:2.0.31700`
    - Base Image Nginx: `mulesoft/supply-chain-nginx-base-image:3.2.1000`
- These dependencies are updated for [installing Runtime Fabric as a Kubernetes (K8s) operator](https://docs.mulesoft.com/runtime-fabric/latest/install-openshift):
    
    - Ubi agent version: `mulesoft/rtf-agent-ubi:3.0.41102`
    - Ubi coreAction: `mulesoft/rtf-core-actions-ubi:1.0.10500`
    - Ubi clusterOps: `mulesoft/rtf-cluster-ops-ubi:2.0.19300`
    - Ubi muleClusterIpService: `mulesoft/rtf-mule-clusterip-service-ubi:1.4.11200`
    - Ubi appInit: `mulesoft/rtf-app-init-ubi:1.0.12800`
    - Ubi persistenceGateway: `mulesoft/rtf-object-store-ubi:1.0.15300`
    - Ubi resourceFetcher: `mulesoft/rtf-resource-fetcher-ubi:1.0.22000`
    - Ubi rtfDaemon: `mulesoft/rtf-daemon-ubi:2.0.31700`
    - Ubi Base Nginx: `mulesoft/rtf-ubi-base-nginx:1.0.5900`

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Third-party dependencies are upgraded to address reported security vulnerabilities. There are no API or behavioral changes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24423193</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>lsof</code> output in Mule diagnostics reports generated from Runtime Manager is no longer empty.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24581670</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#supported-kubernetes-versions)Supported Kubernetes Versions

Runtime Fabric version 3.0.41102 supports these Kubernetes versions:

- 1.36.x
- 1.35.x
- 1.34.x
- 1.33.x

## [](#3-0-38401)3.0.38401

**October 29, 2026**

### What’s New

- This release contains security fixes.
- These dependencies are updated for [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):
    
    - agent version: `mulesoft/rtf-agent:3.0.38401`
    - coreAction: `mulesoft/rtf-core-actions:1.0.10000`
    - clusterOps: `mulesoft/rtf-cluster-ops:2.0.18300`
    - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:1.4.10100`
    - appInit: `mulesoft/rtf-app-init:1.0.12100`
    - persistenceGateway: `mulesoft/rtf-object-store:1.0.14600`
    - resourceFetcher: `mulesoft/rtf-resource-fetcher:1.0.19700`
    - rtfDaemon: `mulesoft/rtf-daemon:2.0.29401`
    - Base Image Nginx: `mulesoft/supply-chain-nginx-base-image:3.2.1000`
- These dependencies are updated for [installing Runtime Fabric as a Kubernetes (K8s) operator](https://docs.mulesoft.com/runtime-fabric/latest/install-openshift):
    
    - Ubi agent version: `mulesoft/rtf-agent-ubi:3.0.38401`
    - Ubi coreAction: `mulesoft/rtf-core-actions-ubi:1.0.10000`
    - Ubi clusterOps: `mulesoft/rtf-cluster-ops-ubi:2.0.18300`
    - Ubi muleClusterIpService: `mulesoft/rtf-mule-clusterip-service-ubi:1.4.10100`
    - Ubi appInit: `mulesoft/rtf-app-init-ubi:1.0.12100`
    - Ubi persistenceGateway: `mulesoft/rtf-object-store-ubi:1.0.14600`
    - Ubi resourceFetcher: `mulesoft/rtf-resource-fetcher-ubi:1.0.19700`
    - Ubi rtfDaemon: `mulesoft/rtf-daemon-ubi:2.0.29401`
    - Ubi Base Nginx: `mulesoft/rtf-ubi-base-nginx:1.0.5500`

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This release contains security fixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24630560</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#supported-kubernetes-versions-2)Supported Kubernetes Versions

Runtime Fabric version 3.0.38401 supports these Kubernetes versions:

- 1.36.x
- 1.35.x
- 1.34.x
- 1.33.x

## [](#3-0-35601)3.0.35601

**October 8, 2026**

### What’s New

- Anypoint Runtime Fabric now supports Kubernetes 1.36.
- Anypoint Controller now deletes Mule applications more reliably. Deletion finishes only after Anypoint Platform confirms the application is removed. Deleting an older application no longer affects a newer one with the same name, and applications that never reach the control plane no longer stay stuck.
    
    For more information, refer to [Deploying and Managing Mule Applications Using Anypoint Controller for Kubernetes](https://docs.mulesoft.com/runtime-fabric/latest/deploy-mule-app-anypoint-controller).
- Third-party dependencies are upgraded to address reported security vulnerabilities.
- These dependencies are updated for [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):
    
    - agent version: `mulesoft/rtf-agent:3.0.35601`
    - coreAction: `mulesoft/rtf-core-actions:1.0.9000`
    - clusterOps: `mulesoft/rtf-cluster-ops:2.0.16100`
    - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:1.4.8500`
    - appInit: `mulesoft/rtf-app-init:1.0.10900`
    - persistenceGateway: `mulesoft/rtf-object-store:1.0.12500`
    - resourceFetcher: `mulesoft/rtf-resource-fetcher:1.0.16900`
    - rtfDaemon: `mulesoft/rtf-daemon:2.0.27100`
    - Base Image Nginx: `mulesoft/supply-chain-nginx-base-image:3.2.400`
- These dependencies are updated for [installing Runtime Fabric as a Kubernetes (K8s) operator](https://docs.mulesoft.com/runtime-fabric/latest/install-openshift):
    
    - Ubi agent version: `mulesoft/rtf-agent-ubi:3.0.35601`
    - Ubi coreAction: `mulesoft/rtf-core-actions-ubi:1.0.9000`
    - Ubi clusterOps: `mulesoft/rtf-cluster-ops-ubi:2.0.16100`
    - Ubi muleClusterIpService: `mulesoft/rtf-mule-clusterip-service-ubi:1.4.8500`
    - Ubi appInit: `mulesoft/rtf-app-init-ubi:1.0.10900`
    - Ubi persistenceGateway: `mulesoft/rtf-object-store-ubi:1.0.12500`
    - Ubi resourceFetcher: `mulesoft/rtf-resource-fetcher-ubi:1.0.16900`
    - Ubi rtfDaemon: `mulesoft/rtf-daemon-ubi:2.0.27100`
    - Ubi Base Nginx: `mulesoft/rtf-ubi-base-nginx:1.0.4900`

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>duplicate entries for key [name="rtf-pull-secret"]</code> errors no longer occur when starting Managed Omni in Runtime Fabric.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24445888</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#supported-kubernetes-versions-3)Supported Kubernetes Versions

Runtime Fabric version 3.0.35601 supports these Kubernetes versions:

- 1.36.x
- 1.35.x
- 1.34.x
- 1.33.x

## [](#3-0-34501)3.0.34501

**October 7, 2026**

### What’s New

- Starting with Runtime Fabric agent 3.0.34501, the agent and installer download from regional `esvc-` endpoints. If you use a proxy or firewall, allowlist the endpoint for your cloud before you upgrade. An upgrade fails when the proxy doesn’t allow the endpoint.
    
    [Hostname Endpoint Configuration](https://docs.mulesoft.com/runtime-fabric/latest/install-self-managed-network-configuration#hostname-endpoint-configuration) lists the download endpoint for all control plane clouds. The description for each `esvc-` agent download endpoint includes agent version 3.0.34501.
- Anypoint Runtime Fabric now supports Kubernetes 1.36.
- Anypoint Controller now deletes Mule applications more reliably. Deletion finishes only after Anypoint Platform confirms the application is removed. Deleting an older application no longer affects a newer one with the same name, and applications that never reach the control plane no longer stay stuck.
    
    For more information, refer to [Deploying and Managing Mule Applications Using Anypoint Controller for Kubernetes](https://docs.mulesoft.com/runtime-fabric/latest/deploy-mule-app-anypoint-controller).
- Third-party dependencies are upgraded to address reported security vulnerabilities.
- These dependencies are updated for [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):
    
    - agent version: `mulesoft/rtf-agent:3.0.34501`
    - coreAction: `mulesoft/rtf-core-actions:1.0.9000`
    - clusterOps: `mulesoft/rtf-cluster-ops:2.0.16100`
    - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:1.4.8500`
    - appInit: `mulesoft/rtf-app-init:1.0.10900`
    - persistenceGateway: `mulesoft/rtf-object-store:1.0.12500`
    - resourceFetcher: `mulesoft/rtf-resource-fetcher:1.0.16900`
    - rtfDaemon: `mulesoft/rtf-daemon:2.0.27100`
    - Base Image Nginx: `mulesoft/supply-chain-nginx-base-image:3.2.400`
- These dependencies are updated for [installing Runtime Fabric as a Kubernetes (K8s) operator](https://docs.mulesoft.com/runtime-fabric/latest/install-openshift):
    
    - Ubi agent version: `mulesoft/rtf-agent-ubi:3.0.34501`
    - Ubi coreAction: `mulesoft/rtf-core-actions-ubi:1.0.9000`
    - Ubi clusterOps: `mulesoft/rtf-cluster-ops-ubi:2.0.16100`
    - Ubi muleClusterIpService: `mulesoft/rtf-mule-clusterip-service-ubi:1.4.8500`
    - Ubi appInit: `mulesoft/rtf-app-init-ubi:1.0.10900`
    - Ubi persistenceGateway: `mulesoft/rtf-object-store-ubi:1.0.12500`
    - Ubi resourceFetcher: `mulesoft/rtf-resource-fetcher-ubi:1.0.16900`
    - Ubi rtfDaemon: `mulesoft/rtf-daemon-ubi:2.0.27100`
    - Ubi Base Nginx: `mulesoft/rtf-ubi-base-nginx:1.0.4900`

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgrading the <code>rtf-agent</code> chart with <code>--reuse-values</code> from an older release no longer fails when optional values are missing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23665449</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Third-party dependencies are updated to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24103552</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#supported-kubernetes-versions-4)Supported Kubernetes Versions

Runtime Fabric version 3.0.34501 supports these Kubernetes versions:

- 1.36.x
- 1.35.x
- 1.34.x
- 1.33.x

## [](#3-0-277)3.0.277

**July 30, 2026**

### What’s New

- Anypoint Runtime Fabric now supports Kubernetes 1.35.
- The new `rtfctl agent-truststore` command group lets you inspect, back up, merge, and update the certificate authority (CA) certificates that the Runtime Fabric agent uses for mutually authenticated TLS (mTLS) connections to the Anypoint Platform control plane. This simplifies CA rotation without requiring additional tooling.
    
    For more information, refer to [Managing the Agent Truststore with RTFCTL](https://docs.mulesoft.com/runtime-fabric/latest/manage-agent-truststore-rtfctl) and [Runtime Fabric Command-Line Tool (rtfctl) Release Notes](https://docs.mulesoft.com/jp/release-notes/runtime-fabric/runtime-fabric-command-line-tool-release-notes).
- You can now deploy agent networks to Runtime Fabric. Your Runtime Fabric agent deployment must be on version 3.0.277 or later.
- Starting date October 3, 2025 Runtime Fabric agent supports Oracle Kubernetes Engine (OKE).
- These dependencies are updated for [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):
    
    - agent version: `mulesoft/rtf-agent:3.0.277`
    - coreAction: `mulesoft/rtf-core-actions:1.0.219`
    - clusterOps: `mulesoft/rtf-cluster-ops:2.0.384`
    - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:1.4.92`
    - appInit: `mulesoft/rtf-app-init:1.0.274`
    - persistenceGateway: `mulesoft/rtf-object-store:1.0.312`
    - resourceFetcher: `mulesoft/rtf-resource-fetcher:1.0.333`
    - rtfDaemon: `mulesoft/rtf-daemon:2.0.400`
    - Base Image Nginx: `mulesoft/supply-chain-nginx-base-image:3.2.7`
- These dependencies are updated for [installing Runtime Fabric as a Kubernetes (K8s) operator](https://docs.mulesoft.com/runtime-fabric/latest/install-openshift):
    
    - Ubi agent version: `mulesoft/rtf-agent-ubi:3.0.274`
    - Ubi coreAction: `mulesoft/rtf-core-actions-ubi:1.0.219`
    - Ubi clusterOps: `mulesoft/rtf-cluster-ops-ubi:2.0.384`
    - Ubi muleClusterIpService: `mulesoft/rtf-mule-clusterip-service-ubi:1.4.92`
    - Ubi appInit: `mulesoft/rtf-app-init-ubi:1.0.274`
    - Ubi persistenceGateway: `mulesoft/rtf-object-store-ubi:1.0.312`
    - Ubi resourceFetcher: `mulesoft/rtf-resource-fetcher-ubi:1.0.333`
    - Ubi rtfDaemon: `mulesoft/rtf-daemon-ubi:2.0.400`
    - Ubi Base Nginx: `mulesoft/rtf-ubi-base-nginx:0.3.57`

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Improved identity-bootstrap reliability: failed bootstrap Job pods are now retained for diagnosis, and the retry limit and deadline were increased.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22775237</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FIPS-compliant deployments now apply the correct binary flags consistently.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22822294</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Third-party dependencies are upgraded to address security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22781322, W-23027089</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Runtime Fabric agent now starts correctly on FIPS-enabled clusters.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22011308</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgrades no longer fail when stale bring-your-own-CA (BYOCA) PEM certificates conflict with automatic certificate issuance. This condition is now logged as a warning instead.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22692378</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#supported-kubernetes-versions-5)Supported Kubernetes Versions

Runtime Fabric version 3.x.x supports these Kubernetes versions:

- 1.35.x
- 1.34.x
- 1.33.x
- 1.32.x

## [](#3-0-102)3.0.102

**May 28, 2026**

### What’s New

- The Anypoint Runtime Manager UI now supports handlebar-style placeholders (such as `{{ .ApplicationName }}`) when configuring public endpoints for HTTP route templates. Runtime Manager replaces placeholders that you enter in host or path fields with deployment-specific values at deployment time. The Runtime Manager UI now treats legacy ingress-style strings such as `app-name` as literal strings, not as placeholders, for HTTP route templates.
    
    For details, refer to [HTTP Route-Template Custom-Resource Placeholders](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource#http-route-template-custom-resource-placeholders).
- Supported keys for pod.env field in the Anypoint Controller
    
    When deploying Mule applications using the Anypoint Controller CR (MuleApplication), the pod.env field in the CR spec supports only these keys:
    
    - `ENABLE_CONSOLE_LOG`: Enables console logging for the application container.
    - `ENABLE_READINESS_PROBE_ON_HTTP_GET`: Enables the native Kubernetes HTTP GET readiness probe (requires Mule runtime patches from November 7, 2025 or later).
    - `DISABLE_PER_APP_SA`: Disables the per-application service account, causing the Mule application to use the default namespace service account.
        
        For further details, refer to [Kubernetes Customization](https://docs.mulesoft.com/runtime-fabric/latest/deploy-mule-app-anypoint-controller#kubernetes-customization).
- Starting date June 30, 2026 [Generating Apps Diagnostics and Analyzing with Einstein](https://docs.mulesoft.com/runtime-fabric/latest/view-app-diagnostics) is supported.
- Starting date October 3, 2025 Runtime Fabric agent supports Oracle Kubernetes Engine (OKE).
- These dependencies are updated for [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):
    
    - agent version: `mulesoft/rtf-agent:3.0.102`
    - coreAction: `mulesoft/rtf-core-actions:1.0.200`
    - clusterOps: `mulesoft/rtf-cluster-ops:2.0.299`
    - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:1.4.52`
    - appInit: `mulesoft/rtf-app-init:1.0.245`
    - persistenceGateway: `mulesoft/rtf-object-store:1.0.264`
    - resourceFetcher: `mulesoft/rtf-resource-fetcher:1.0.259`
    - rtfDaemon: `mulesoft/rtf-daemon:2.0.284`
    - Base Image Nginx: `mulesoft/supply-chain-nginx-base-image:3.1.44`
- These dependencies are updated for [installing Runtime Fabric as a Kubernetes (K8s) operator](https://docs.mulesoft.com/runtime-fabric/latest/install-openshift):
    
    - Ubi agent version: `mulesoft/rtf-agent-ubi:3.0.102`
    - Ubi coreAction: `mulesoft/rtf-core-actions-ubi:1.0.200`
    - Ubi clusterOps: `mulesoft/rtf-cluster-ops-ubi:2.0.299`
    - Ubi muleClusterIpService: `mulesoft/rtf-mule-clusterip-service-ubi:1.4.52`
    - Ubi appInit: `mulesoft/rtf-app-init-ubi:1.0.245`
    - Ubi persistenceGateway: `mulesoft/rtf-object-store-ubi:1.0.264`
    - Ubi resourceFetcher: `mulesoft/rtf-resource-fetcher-ubi:1.0.259`
    - Ubi rtfDaemon: `mulesoft/rtf-daemon-ubi:2.0.284`
    - Ubi Base Nginx: `mulesoft/rtf-ubi-base-nginx:0.3.48`

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Updated third-party dependencies to address security vulnerabilities. These changes include no API or behavioral modifications and are part of the standard security maintenance cadence included in every Runtime Fabric release.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22371736</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Timing-related failures no longer prevent applications created by Anypoint Controller from being deleted.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22200626</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FIPS-compliant deployments now apply the correct binary flags consistently.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22265793, W-22348521</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>rtfctl</code> installations now create the <code>am-monitoring-certificate</code> secret automatically.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21562809</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#supported-kubernetes-versions-6)Supported Kubernetes Versions

Runtime Fabric version 3.0.102 supports these Kubernetes versions:

- 1.34.x
- 1.33.x
- 1.32.x
- 1.31.x

## [](#3-0-43)3.0.43

**March 11, 2026**

### What’s New

- Runtime Fabric agent version 3.0.43 now supports Kubernetes (K8s) 1.34.
- Starting date June 30, 2026 [Generating Apps Diagnostics and Analyzing with Einstein](https://docs.mulesoft.com/runtime-fabric/latest/view-app-diagnostics) is supported.
- Starting date October 3, 2025 Runtime Fabric agent supports Oracle Kubernetes Engine (OKE).
- These dependencies are updated for [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):
    
    - agent version: `mulesoft/rtf-agent:3.0.43`
    - coreAction: `mulesoft/rtf-core-actions:1.0.178`
    - clusterOps: `mulesoft/rtf-cluster-ops:2.0.273`
    - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:1.4.41`
    - appInit: `mulesoft/rtf-app-init:1.0.225`
    - persistenceGateway: `mulesoft/rtf-object-store:1.0.246`
    - resourceFetcher: `mulesoft/rtf-resource-fetcher:1.0.233`
    - rtfDaemon: `mulesoft/rtf-daemon:2.0.246`
    - Base Image Nginx: `mulesoft/supply-chain-nginx-base-image:3.1.42`
- These dependencies are updated for [installing Runtime Fabric as a Kubernetes (K8s) operator](https://docs.mulesoft.com/runtime-fabric/latest/install-openshift):
    
    - Ubi agent version: `mulesoft/rtf-agent-ubi:3.0.43`
    - Ubi coreAction: `mulesoft/rtf-core-actions-ubi:1.0.178`
    - Ubi clusterOps: `mulesoft/rtf-cluster-ops-ubi:2.0.273`
    - Ubi muleClusterIpService: `mulesoft/rtf-mule-clusterip-service-ubi:1.4.41`
    - Ubi appInit: `mulesoft/rtf-app-init-ubi:1.0.225`
    - Ubi persistenceGateway: `mulesoft/rtf-object-store-ubi:1.0.246`
    - Ubi resourceFetcher: `mulesoft/rtf-resource-fetcher-ubi:1.0.233`
    - Ubi rtfDaemon: `mulesoft/rtf-daemon-ubi:2.0.246`
    - Ubi Base Nginx: `mulesoft/rtf-ubi-base-nginx:0.3.30`

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This release includes security fixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20921271</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric application initialization pods no longer fail with <code>Error: checksum validation failed</code> following a Runtime Fabric upgrade. The application init container now correctly detects corrupt or outdated cache artifacts and requests a new version from the upstream.</p>
</div>
<div class="paragraph">
<p>New or updated deployments automatically receive this fix with the latest Runtime Fabric version. Redeploy existing applications to use the updated init container image and resolve any persistent checksum errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20383477</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#supported-kubernetes-versions-7)Supported Kubernetes Versions

Runtime Fabric version 3.0.43 supports these Kubernetes versions:

- 1.34.x
- 1.33.x
- 1.32.x
- 1.31.x

## [](#3-0-1)3.0.1

**December 8, 2025**

### What’s New

- Runtime Fabric agent version 3.0.1 now supports Anypoint Controller for Kubernetes. This operator enables you to deploy and manage Mule applications on Runtime Fabric using GitOps workflows and Custom Resources (CR).
    
    For details, refer to [Deploying and Managing Mule Applications Using Anypoint Controller for Kubernetes](https://docs.mulesoft.com/runtime-fabric/latest/deploy-mule-app-anypoint-controller).
- Runtime Fabric agent version 3.0.1 now supports Mule app restart. You can restart applications to resolve runtime issues such as memory leaks or unresponsive services without redeploying. All restart activities are tracked in the Access Management audit log.
    
    For details, refer to [Restarting Mule Applications on Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/restart-applications).
- Runtime Fabric agent version 3.0.1 removes support for the legacy DaemonSet-based log forwarding method. Application logs are now forwarded exclusively through sidecar containers deployed alongside each application replica, providing better isolation and improved resource management.
    
    For details, refer to [Log Forwarding in Runtime Fabric 3.0.1](https://docs.mulesoft.com/runtime-fabric/latest/use-anypoint-monitoring#log-forwarding-in-runtime-fabric-3-0-0).
- When using Runtime Fabric 3.0.1 or later, the HTTP GET readiness probe configuration (which defaults to false) requires your applications to run on Mule runtime engine patches from [November 7, 2025](https://docs.mulesoft.com/jp/release-notes/runtime-fabric/runtime-fabric-runtimes-release-notes#november-7-2025), or later. If this feature is enabled for applications on older patches, they may fail to become ready or restart correctly. If you can’t upgrade your runtimes immediately, make sure the feature remains disabled. For details, refer to [Readiness Probe](https://docs.mulesoft.com/runtime-fabric/latest/customize-kubernetes-crd#enable-readiness-probe).
- Starting date June 30, 2026 [Generating Apps Diagnostics and Analyzing with Einstein](https://docs.mulesoft.com/runtime-fabric/latest/view-app-diagnostics) is supported.
- Starting date October 3, 2025 Runtime Fabric agent supports Oracle Kubernetes Engine (OKE).
- These dependencies are updated for [installing and managing Runtime Fabric with a local registry](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry):
    
    - agent version: `mulesoft/rtf-agent:3.0.1`
    - coreAction: `mulesoft/rtf-core-actions:1.0.177`
    - clusterOps: `mulesoft/rtf-cluster-ops:2.0.266`
    - muleClusterIpService: `mulesoft/rtf-mule-clusterip-service:1.4.39`
    - appInit: `mulesoft/rtf-app-init:1.0.222`
    - persistenceGateway: `mulesoft/rtf-object-store:1.0.242`
    - resourceFetcher: `mulesoft/rtf-resource-fetcher:1.0.228`
    - rtfDaemon: `mulesoft/rtf-daemon:2.0.218`
    - Base Image Nginx: `mulesoft/supply-chain-nginx-base-image:3.1.40`
- These dependencies are updated for [installing Runtime Fabric as a Kubernetes (K8s) operator](https://docs.mulesoft.com/runtime-fabric/latest/install-openshift):
    
    - Ubi agent version: `mulesoft/rtf-agent-ubi:3.0.1`
    - Ubi coreAction: `mulesoft/rtf-core-actions-ubi:1.0.177`
    - Ubi clusterOps: `mulesoft/rtf-cluster-ops-ubi:2.0.266`
    - Ubi muleClusterIpService: `mulesoft/rtf-mule-clusterip-service-ubi:1.4.39`
    - Ubi appInit: `mulesoft/rtf-app-init-ubi:1.0.222`
    - Ubi persistenceGateway: `mulesoft/rtf-object-store-ubi:1.0.242`
    - Ubi resourceFetcher: `mulesoft/rtf-resource-fetcher-ubi:1.0.228`
    - Ubi rtfDaemon: `mulesoft/rtf-daemon-ubi:2.0.218`
    - Ubi Base Nginx: `mulesoft/rtf-ubi-base-nginx:0.3.30`

### Fixed Issues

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This release includes security fixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20141521</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Applying a trust anchor (certificate) for a local, self-signed registry now works correctly on Runtime Fabric, ensuring the Runtime Fabric agent can establish trust.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16483594</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Deploying updated applications using the Mule Maven Plugin 4.6.0 with a <code>-SNAPSHOT</code> version to Runtime Fabric now correctly deploys the latest asset.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20077300</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Excessive process accumulation in readiness probes no longer occurs, ensuring more stable application startup.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19853421</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#supported-kubernetes-versions-8)Supported Kubernetes Versions

Runtime Fabric version 3.0.1 supports these Kubernetes versions:

- 1.33.x
- 1.32.x
- 1.31.x
- 1.30.x

## [](#see-also)See Also

- [Troubleshooting Runtime Fabric with RTFCTL](https://docs.mulesoft.com/runtime-fabric/latest/troubleshoot-rtf-rtfctl)
- [Known Issues](https://help.salesforce.com/s/issues)