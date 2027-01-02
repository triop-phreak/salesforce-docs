---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3ab7ae58cfcc2f6670d9ceab23ba3f1affa4b93aa991d92d7f70f4dea244a232
title: Omni Gateway Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/gateway/gateway-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/gateway/gateway-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 78d89fd3a6f305381adfda5cb5288ee4d514972d44de28b92730089103df4131
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Omni Gateway Release Notes

These release notes reflect enhancements, changes, and bug fixes for Omni Gateway.

In addition to these release notes, see:

- [Model Proxy Release Notes](https://docs.mulesoft.com/release-notes/gateway/model-proxy-release-notes)

## [](#1-15-1)1.15.1

**December 11, 2026**

MuleSoft announces the release of Omni Gateway 1.15.1.

### What’s New

- The JWT Validation policy now supports SPIFFE JWT-SVID authentication. For more information, see [Validating SPIFFE JWT-SVIDs](https://docs.mulesoft.com/gateway/latest/policies-included-jwt-validation#spiffe-jwt-svid).
- The Tracing policy now supports typed labels. Use the optional **Value type** field to set the type of a label’s span attribute to String, Integer, Double, or Boolean.
- If you don’t configure sampling for an API, the Tracing policy now uses the global sampling configuration.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>When multiple deployment versions arrive while the Control node is unavailable, the latest version now reports its final status (success or failed) to Anypoint Platform.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24680696</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you change the Redis shared storage settings in a <code>Configuration</code> resource (<a href="https://docs.mulesoft.com/gateway/latest/local-shared-storage-config" class="xref page">Local Mode</a>, <a href="https://docs.mulesoft.com/gateway/latest/conn-shared-storage-config" class="xref page">Connected Mode</a>), Omni Gateway now closes its previous Redis connections instead of leaving them open.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24818188</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Policies now respect the <strong>Global connection buffer limit</strong> that you set in Runtime Manager. Previously, policies used only the <code>FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES</code> environment variable or the 1 MB default, so requests and responses larger than 1 MB could fail even after you raised the limit in Runtime Manager. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/conn-env-variables#runtime-manager-global-routing" class="xref page">Configure Global and Routing Settings in Runtime Manager</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24858696</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A Selector PolicyBinding that includes nested DataWeave configuration now applies to every API instance instead of only the first.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24874974</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When one section of the connected-mode configuration is invalid, Omni Gateway now applies the valid sections.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25025575</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fluent Bit outputs no longer duplicate monitoring records after a failed delivery is retried.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22969914</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fluent Bit reloads no longer cause metering, system resource usage, or custom metrics data to be lost or duplicated.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25221683</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-100290</p>
</li>
<li>
<p>CVE-2026-107493</p>
</li>
<li>
<p>CVE-2026-107494</p>
</li>
<li>
<p>CVE-2026-107496</p>
</li>
<li>
<p>CVE-2026-115819</p>
</li>
<li>
<p>CVE-2026-120666</p>
</li>
<li>
<p>CVE-2026-121482</p>
</li>
<li>
<p>CVE-2026-121757</p>
</li>
<li>
<p>CVE-2026-121758</p>
</li>
<li>
<p>CVE-2026-124024</p>
</li>
<li>
<p>CVE-2026-124709</p>
</li>
<li>
<p>CVE-2026-124851</p>
</li>
<li>
<p>CVE-2026-126765</p>
</li>
<li>
<p>CVE-2026-136270</p>
</li>
<li>
<p>CVE-2026-18374</p>
</li>
<li>
<p>CVE-2026-19499</p>
</li>
<li>
<p>CVE-2026-19542</p>
</li>
<li>
<p>CVE-2026-35190</p>
</li>
<li>
<p>CVE-2026-5435</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-6238</p>
</li>
<li>
<p>CVE-2026-6368</p>
</li>
<li>
<p>CVE-2026-6791</p>
</li>
<li>
<p>CVE-2026-77117</p>
</li>
<li>
<p>CVE-2026-80489</p>
</li>
<li>
<p>CVE-2026-84243</p>
</li>
<li>
<p>CVE-2026-84785</p>
</li>
<li>
<p>CVE-2026-84786</p>
</li>
<li>
<p>CVE-2026-8674</p>
</li>
<li>
<p>CVE-2026-86805</p>
</li>
<li>
<p>CVE-2026-88822</p>
</li>
<li>
<p>CVE-2026-88823</p>
</li>
<li>
<p>CVE-2026-89092</p>
</li>
<li>
<p>CVE-2026-95691</p>
</li>
<li>
<p>CVE-2026-95692</p>
</li>
<li>
<p>CVE-2026-95818</p>
</li>
<li>
<p>CVE-2026-97399</p>
</li>
<li>
<p>GHSA-q7gw-24fr-5p69</p>
</li>
<li>
<p>GO-2026-6975</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25040074, W-25040069</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-15-0)1.15.0

**November 19, 2026**

MuleSoft announces the release of Omni Gateway 1.15.0.

### What’s New

- Envoy is now upgraded to version 1.40.0.
- Fluent Bit is now upgraded to version 5.1.3.
- Omni Gateway and the Schema Validation policy now support OpenAPI Specification (OAS) 3.1 and 3.2 for REST API instances.
    
    See [Schema Validation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-schema-validation).
- Omni Gateway now supports Red Hat Enterprise Linux (RHEL) 10.
    
    See [Red Hat Enterprise Linux](https://docs.mulesoft.com/gateway/latest/install#install-rhel).
- You can now configure default inbound and outbound TLS context that apply to all API instances and upstream services that use `https://` paths. Applying a TLS policy or a TLS context in the UI overrides the default TLS context. The outbound default also applies to outbound calls made by policies.
    
    - For Local Mode gateways, configure default TLS contexts by using the `defaultTLS.inbound` and `defaultTLS.outbound` fields of the `Configuration` resource. The `defaultTLS.outboundPolicyCalls` field is deprecated. Use `defaultTLS.outbound` instead. If both fields are set, Omni Gateway ignores `defaultTLS.outboundPolicyCalls`.
        
        See [Configure Default TLS Contexts with a Configuration Resource](https://docs.mulesoft.com/gateway/latest/local-tls-config#default-tls) and [Deprecated `outboundPolicyCalls` Parameter](https://docs.mulesoft.com/gateway/latest/policies-tls-configuration#deprecated-outbound-policy-calls).
    - In Connected Mode and managed gateways, configure the default inbound and outbound TLS contexts configured in Runtime Manager.
        
        See [Configure Default TLS Contexts in Runtime Manager](https://docs.mulesoft.com/gateway/latest/conn-tls-config#default-tls) and [Configure Default TLS Contexts in Runtime Manager](https://docs.mulesoft.com/gateway/latest/managed-tls-config#default-tls).
    - For managed gateways on Runtime Fabric with last-mile security enabled, a default inbound TLS context that includes a keystore replaces the generated self-signed certificate.
        
        See [Configure Default TLS Contexts in Runtime Manager](https://docs.mulesoft.com/gateway/latest/managed-tls-config#default-tls).
- Managed Omni Gateway on Runtime Fabric now uses the forward proxy settings of Runtime Fabric. You no longer need to apply a `Configuration` resource to each gateway to configure the proxy.
    
    See [Configure a Forward Proxy for Managed Omni Gateway on Runtime Fabric](https://docs.mulesoft.com/gateway/latest/managed-forward-proxy).
- You can now configure a correlation ID for all API instances.
    
    See [Configuring a Correlation ID in Local Mode](https://docs.mulesoft.com/gateway/latest/local-correlation-id-config), [Configuring a Correlation ID in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-correlation-id-config), and [Configuring a Correlation ID for Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/managed-correlation-id-config).
- The Correlation ID Override policy is added to override the global correlation ID header and generation expression for a single API instance.
    
    See [Correlation ID Override Policy](https://docs.mulesoft.com/gateway/latest/policies-included-correlation-id-override).
- The External Authorization policy now supports caching authorization decisions per client identity. Matching requests skip the call to the authorization service. Authorization service errors and timeouts are never cached.
    
    See [Authorization Decision Caching](https://docs.mulesoft.com/gateway/latest/policies-included-external-authorization#authorization-decision-caching).
- The DataWeave Body Transformation Outbound and DataWeave Headers Transformation Outbound policies are added to transform, with a DataWeave script, the body or headers of requests sent to a specific upstream service and of its responses.
    
    See [DataWeave Body Transformation Outbound Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-dataweave-body-transformation) and [DataWeave Headers Transformation Outbound Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-dataweave-headers-transformation).
- The Credential Injection OAuth 2.1 Token Broker (Authorization Code) policy is added to inject each user’s own upstream access token into outbound requests. When no token is available, the policy returns a link that the user follows to connect their account.
    
    See [Credential Injection OAuth 2.1 Token Broker (Authorization Code) Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth-token-broker).
- The OAuth 2.1 Token Broker Connect (Authorization Code) policy is added to host the browser login and consent flow for connecting upstream accounts. The policy also presents authorization-required responses in a format that MCP clients understand.
    
    See [OAuth 2.1 Token Broker Connect (Authorization Code) Policy](https://docs.mulesoft.com/gateway/latest/policies-included-oauth-token-broker-connect).
- In Connected Mode, Runtime Manager runtime configurations now take precedence over `Configuration` resources. To adjust precedence the edit the `flex.mulesoft.com/resource-priority` label in the `Configuration` resource.
    
    For an example of how to set the priority value, see [Runtime Manager Runtime Configuration and Configuration Resource Priority](https://docs.mulesoft.com/gateway/latest/conn-tls-config#resource-priority).
- Base-path canonicalization is now enabled by default in all Self-Managed Omni Gateway deployments. To restore the previous behavior, set `FLEX_BASE_PATH_CANONICALIZER_ENABLED` to `false`.
    
    See [Configure Omni Gateway Environment Variables in Local Mode](https://docs.mulesoft.com/gateway/latest/local-env-variables) and [Configure Omni Gateway Environment Variables in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-env-variables).
- Configuration caching (control node) now encrypts cached data from Anypoint Platform, such as private keys and client secrets, in shared storage. By default, the encryption key is derived from the registration private key. To use a different key, set `FLEX_STORAGE_ENCRYPTION_KEY`. To disable encryption, set `FLEX_CONTROL_NODE_STORAGE_ENCRYPTION_ENABLED` to `false`. Existing data isn’t migrated. To encrypt it, run `flexctl reset` and restart all replicas. Replicas running earlier versions and 1.15.0 replicas can’t share the same Redis storage.
    
    See [Configuring Omni Gateway Configuration Caching in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-replica-caching).
- Omni Gateway now uses the `X-Forwarded-Host` header for host-based routing and policy rule matching. If a request doesn’t include it, Omni Gateway sets it from the Host header, so upstream services also receive it.
    
    See [Traffic Management for Multiple Upstream Services](https://docs.mulesoft.com/gateway/latest/policies-included-traffic-management-route) and [Declarative Configuration Reference Guide](https://docs.mulesoft.com/gateway/latest/local-configuration-reference-guide).
- You can now set how long Omni Gateway in Connected Mode waits for the initial configuration to settle at startup with the `FLEX_STARTUP_DEBOUNCE_TIME` environment variable or the `gateway.startupDebounceTime` Helm value.
    
    See [Configure Omni Gateway Environment Variables in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-env-variables) and [Combine the Readiness Probe with the Startup Debounce Time](https://docs.mulesoft.com/gateway/latest/conn-readiness-liveness#readiness-startup-debounce).
- The Omni Gateway Helm chart can now create a PodDisruptionBudget (`podDisruptionBudget.enabled`, default `maxUnavailable: 1`) and a VerticalPodAutoscaler (`verticalPodAutoscaler.enabled`, default `updateMode: Off`) for the gateway Deployment. The VerticalPodAutoscaler requires the Kubernetes Vertical Pod Autoscaler in the cluster.
    
    See [Configure a Pod Disruption Budget](https://docs.mulesoft.com/gateway/latest/gateway-k8-high-availability#pod-disruption-budget) and [Configure Vertical Pod Autoscaling](https://docs.mulesoft.com/gateway/latest/gateway-k8-high-availability#vertical-pod-autoscaler).
- Omni Gateway deployments managed by Runtime Fabric now support custom labels set through `kubernetes.deployment.metadata.labels` in a `KubernetesTemplate` custom resource. These labels apply to the Deployment, its pods, and related resources. The reserved `app` and `version` labels can’t be overridden.
    
    See [Customize Kubernetes Resources for Managed Omni Gateway on Runtime Fabric](https://docs.mulesoft.com/gateway/latest/managed-kubernetes-template).
- Omni Gateway no longer sets the `CAP_NET_BIND_SERVICE` file capability on the Envoy binary. The `flex-gateway` systemd service now grants it instead. For container deployments outside the Helm chart that listen on ports below 1024, allow unprivileged port binding (`net.ipv4.ip_unprivileged_port_start`) or grant the `NET_BIND_SERVICE` capability.
    
    See [Ports, IPs, and Hostnames Allowlist Requirements](https://docs.mulesoft.com/gateway/latest/review-prerequisites#ports-below-1024).

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Gateway no longer sends runtime log records that have no message.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24430178</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The DataWeave and SOAP Schema Validation policies no longer omit their logs from the Omni Gateway logs. These logs now include the policy, API instance, and request ID, and respect the configured log level.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24078475</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer leaves empty or incomplete <code>registration.yaml</code> or <code>certificate.yaml</code> files in the output directory when the <code>flexctl registration create</code> or <code>flexctl registration renew</code> command fails.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12717907</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>flexctl check connections</code> command no longer reports a successful connection when the configured forward proxy rejects the request with a <code>407 Proxy Authentication Required</code> response.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23969867</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Schema Validation policy no longer fails to apply when an OAS 3.0 specification includes <code>null</code> in the <code>enum</code> of a nullable <code>integer</code>, <code>number</code>, or <code>boolean</code> schema.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24409155</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>CVE-2026-61674</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23425257, W-24470081</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-6)1.14.6

**December 11, 2026**

MuleSoft announces the release of Omni Gateway 1.14.6.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>When multiple deployment versions arrive while the Control node is unavailable, the latest version now reports its final status (success or failed) to Anypoint Platform.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24680696</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you change the Redis shared storage settings in a <code>Configuration</code> resource (<a href="https://docs.mulesoft.com/gateway/latest/local-shared-storage-config" class="xref page">Local Mode</a>, <a href="https://docs.mulesoft.com/gateway/latest/conn-shared-storage-config" class="xref page">Connected Mode</a>), Omni Gateway now closes its previous Redis connections instead of leaving them open.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24818188</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Schema Validation policy no longer fails to apply when an OAS 3.0 specification includes <code>null</code> in the <code>enum</code> of a nullable <code>integer</code>, <code>number</code>, or <code>boolean</code> schema.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24409155</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A Selector PolicyBinding that includes nested DataWeave configuration now applies to every API instance instead of only the first.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24874974</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When one section of the connected-mode configuration is invalid, Omni Gateway now applies the valid sections.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25025575</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fluent Bit outputs no longer duplicate monitoring records after a failed delivery is retried.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22969914</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fluent Bit reloads no longer cause metering, system resource usage, or custom metrics data to be lost or duplicated.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25221683</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-100290</p>
</li>
<li>
<p>CVE-2026-107493</p>
</li>
<li>
<p>CVE-2026-107494</p>
</li>
<li>
<p>CVE-2026-107496</p>
</li>
<li>
<p>CVE-2026-115819</p>
</li>
<li>
<p>CVE-2026-120666</p>
</li>
<li>
<p>CVE-2026-121482</p>
</li>
<li>
<p>CVE-2026-121757</p>
</li>
<li>
<p>CVE-2026-121758</p>
</li>
<li>
<p>CVE-2026-124024</p>
</li>
<li>
<p>CVE-2026-124709</p>
</li>
<li>
<p>CVE-2026-124851</p>
</li>
<li>
<p>CVE-2026-126765</p>
</li>
<li>
<p>CVE-2026-136270</p>
</li>
<li>
<p>CVE-2026-18374</p>
</li>
<li>
<p>CVE-2026-19499</p>
</li>
<li>
<p>CVE-2026-19542</p>
</li>
<li>
<p>CVE-2026-35190</p>
</li>
<li>
<p>CVE-2026-5435</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-6238</p>
</li>
<li>
<p>CVE-2026-6368</p>
</li>
<li>
<p>CVE-2026-6791</p>
</li>
<li>
<p>CVE-2026-77117</p>
</li>
<li>
<p>CVE-2026-80489</p>
</li>
<li>
<p>CVE-2026-84243</p>
</li>
<li>
<p>CVE-2026-84785</p>
</li>
<li>
<p>CVE-2026-84786</p>
</li>
<li>
<p>CVE-2026-8674</p>
</li>
<li>
<p>CVE-2026-86805</p>
</li>
<li>
<p>CVE-2026-88822</p>
</li>
<li>
<p>CVE-2026-88823</p>
</li>
<li>
<p>CVE-2026-89092</p>
</li>
<li>
<p>CVE-2026-95691</p>
</li>
<li>
<p>CVE-2026-95692</p>
</li>
<li>
<p>CVE-2026-95818</p>
</li>
<li>
<p>CVE-2026-97399</p>
</li>
<li>
<p>GHSA-q7gw-24fr-5p69</p>
</li>
<li>
<p>GO-2026-6975</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25040074, W-25040069</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-5)1.14.5

**November 18, 2026**

MuleSoft announces the release of Omni Gateway 1.14.5.

### What’s New

- You can now configure the Redis shared storage timeout and number of retries with the new optional `timeoutMilliseconds` and `maxRetries` fields in the `sharedStorage.redis` configuration resource. If you don’t set these fields, Omni Gateway uses a two-second timeout and one retry, instead of the previous five-second connect timeout, three-second read and write timeout, and three retries. To keep behavior similar to previous versions, set `timeoutMilliseconds: 3000` and `maxRetries: 3`.
- The Credential Injection API Key policy now supports removing specified headers, such as an existing `Authorization` header, from the request before injecting the credential.
- The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies now receive the consumer URL for protected resource metadata from the API instance’s configuration, so they no longer need to retrieve it from Anypoint API Manager.
- Envoy is now upgraded to version 1.37.11.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Gateway no longer drops non-standard ports from the <code>Host</code> header sent to upstream services.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22512224</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer returns <code>404</code> responses for requests to an API instance whose address includes a domain and a non-default port (for example, <code><a href="http://orders.example.com:8081/" class="bare">http://orders.example.com:8081/</a></code>), and policies applied to those API instances now apply to the requests.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24767532</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When tracing is enabled, Omni Gateway no longer adds the <code>x-envoy-decorator-operation</code> header to responses, which could expose the API instance name. To keep sending the header, set <code>FLEX_ENVOY_HEADERS_ENABLED</code> to <code>true</code>. The header then carries the trace span name.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24472278</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Health Check policy now reports violations as blocked requests, so they’re counted as policy violations and trigger the configured alerts.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24513215</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies no longer return a <code>500</code> error when the introspection server responds with a <code>400</code> error. They now return a <code>401</code> error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24279775</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Disk and distributed shared storage no longer remove entries from stores configured without expiration (TTL <code>0</code>) after 14 days. Stores created before this fix keep the 14-day expiration. To apply the fix to them, remove the Omni Gateway container and start a new one.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24887572</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The JWT Validation policy no longer fails to apply when custom claim validation is enabled and only mandatory custom claims are configured.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24532054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer wraps error responses of SOAP API instances in another SOAP fault when the response is already a SOAP 1.1, SOAP 1.2, or multipart (MTOM/SwA) message. SOAP faults generated by Omni Gateway now use the SOAP version of the request envelope.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24945734</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The SOAP Schema Validation policy no longer chooses the SOAP version of its fault responses based on the <code>SOAPAction</code> header. Faults now use the SOAP version of the configured service port binding.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24945734</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-27171</p>
</li>
<li>
<p>CVE-2026-78661</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-85091</p>
</li>
<li>
<p>CVE-2026-97045</p>
</li>
<li>
<p>CVE-2026-97054</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24764986, W-24765178</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-4)1.14.4

**October 23, 2026**

MuleSoft announces the release of Omni Gateway 1.14.4.

### What’s New

- Custom PDK policies can now access an API instance’s configured consumer URL through `api.consumerUri` in API Context.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Gateway now rejects certificates chaining through known compromised eMudhra intermediate certificates.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24628768</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-35189</p>
</li>
<li>
<p>CVE-2026-35191</p>
</li>
<li>
<p>CVE-2026-42772</p>
</li>
<li>
<p>CVE-2026-54872</p>
</li>
<li>
<p>CVE-2026-54873</p>
</li>
<li>
<p>CVE-2026-54875</p>
</li>
<li>
<p>CVE-2026-72897</p>
</li>
<li>
<p>CVE-2026-75804</p>
</li>
<li>
<p>CVE-2026-75805</p>
</li>
<li>
<p>CVE-2026-75806</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-77696</p>
</li>
<li>
<p>CVE-2026-78659</p>
</li>
<li>
<p>CVE-2026-78660</p>
</li>
<li>
<p>CVE-2026-78663</p>
</li>
<li>
<p>CVE-2026-78669</p>
</li>
<li>
<p>CVE-2026-84782</p>
</li>
<li>
<p>CVE-2026-84784</p>
</li>
<li>
<p>CVE-2026-97032</p>
</li>
<li>
<p>CVE-2026-111943</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24624014</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-3)1.14.3

**October 20, 2026**

MuleSoft announces the release of Omni Gateway 1.14.3.

### What’s New

- Envoy is now upgraded to version 1.37.8.
- Tracing custom labels now support integer, floating-point, and boolean OpenTelemetry attributes, and values resolved through Envoy substitution expressions.
- The Credential Injection API Key policy now supports DataWeave expressions to resolve the API key from request attributes or payloads at runtime.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Path normalization is now disabled by default. To enable it, set <code>FLEX_PATH_NORMALIZATION_ENABLED</code> to <code>true</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24443266</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Helm deployments now preserve a configured API address trailing slash and enable base-path canonicalization by default. APIs configured with a slashless base path can accept requests to that exact base path.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24541915</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway now uses <code>/var/tmp</code> for temporary files, avoiding failures in containers with a read-only root filesystem.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24279051</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric Helm deployments now normalize wildcard-prefixed forward-proxy exclusions and omit unsupported CIDR entries.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24460337</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Helm-generated inbound TLS bindings now apply the correct TLS-context precedence when APIs share a listener.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24511699</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Gateway-agent configuration generation now uses less memory when multiple distinct WebAssembly policies are applied.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24390601</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Injection Protection policy no longer incorrectly rejects legitimate multipart SOAP requests with binary attachments when body scanning is enabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24361237</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The JWT Validation policy now accepts RSA keys with padded base64url parameters in JWKS responses.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24309516</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control-node replicas now retry concurrent revision updates with backoff instead of failing deployments with a precondition error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24580345</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-48521</p>
</li>
<li>
<p>CVE-2026-50572</p>
</li>
<li>
<p>CVE-2026-56857</p>
</li>
<li>
<p>CVE-2026-56866</p>
</li>
<li>
<p>CVE-2026-73511</p>
</li>
<li>
<p>CVE-2026-73512</p>
</li>
<li>
<p>CVE-2026-73513</p>
</li>
<li>
<p>CVE-2026-73546</p>
</li>
<li>
<p>CVE-2026-73547</p>
</li>
<li>
<p>CVE-2026-73548</p>
</li>
<li>
<p>CVE-2026-73549</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-73550</p>
</li>
<li>
<p>CVE-2026-73551</p>
</li>
<li>
<p>CVE-2026-73552</p>
</li>
<li>
<p>CVE-2026-73553</p>
</li>
<li>
<p>CVE-2026-78667</p>
</li>
<li>
<p>CVE-2026-94439</p>
</li>
<li>
<p>CVE-2026-94440</p>
</li>
<li>
<p>CVE-2026-94448</p>
</li>
<li>
<p>CVE-2026-97030</p>
</li>
<li>
<p>CVE-2026-97031</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24456219, W-24578725</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-2)1.14.2

**October 1, 2026**

MuleSoft announces the release of Omni Gateway 1.14.2.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>The JWT Validation, OpenID Connect OAuth 2.0 Token Enforcement, and OAuth 2.0 Token Introspection policies now preserve path segments and trailing slashes from consumer URLs when generating protected resource metadata URLs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24119444</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway now preserves percent-encoded reserved characters, such as <code>%2F</code> and <code>%3A</code>, in upstream URL paths when forwarding requests to backend services.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24135806</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Per-API message logs in API Manager now populate correctly for Omni Gateway registrations that use v1 URLs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24332213</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-1)1.14.1

**September 25, 2026**

MuleSoft announces the release of Omni Gateway 1.14.1.

### What’s New

- Managed Omni Gateway deployments on Runtime Fabric now support forward proxy configuration.
- `Configuration` resources now support environment variable expansion in string and scalar values.
- Self-Managed Omni Gateway can now internally rewrite requests that exactly match a configured slashless API base path, such as `/api`, to its slash-terminated form (`/api/`). Set `FLEX_BASE_PATH_CANONICALIZER_ENABLED` to `true` to enable this behavior.
- The Message Logging policy now supports masking regex capture groups while preserving the rest of the matched value.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Configuration caching (control node) reliability is improved, including Redis recovery, deployment status, and configuration synchronization.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22456427</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Log records larger than 32 KB no longer split into separate lines that lose their logging metadata. Oversized records are truncated instead.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24055090</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway running in Connected Mode no longer sends duplicate runtime logs to Anypoint Platform after logging configuration changes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24037601</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Managed Omni Gateway deployments on Runtime Fabric no longer fail when the same image pull secret is supplied twice.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24195540</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Basic Authentication: LDAP policy no longer includes sensitive authentication data in logs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24118398</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Connect OAuth 2.0 Token Enforcement policy now correctly applies <code>defaultTLS.outboundPolicyCalls</code> to identity-provider token requests without applying those settings to Anypoint Platform connections.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24268807</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Tracing now preserves custom server span names without forwarding the <code>x-envoy-decorator-operation</code> header to upstream services. Upstream-only span tags no longer appear on server spans.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23923463</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-5450</p>
</li>
<li>
<p>CVE-2026-5928</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>GHSA-2v4p-qf9q-27wj</p>
</li>
<li>
<p>GHSA-8wmf-6v46-5gfg</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24126253</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-14-0)1.14.0

**September 2, 2026**

MuleSoft announces the release of Omni Gateway 1.14.0.

### What’s New

- The JavaScript Scripting policy is added to run a user-supplied JavaScript module that can inspect and modify requests and responses directly from the gateway.
    
    See [JavaScript Scripting Policy](https://docs.mulesoft.com/gateway/latest/policies-included-javascript-scripting).
- The GraphQL Access Control policy is added to authorize incoming GraphQL requests by evaluating Cedar-based access-control rules.
    
    See [GraphQL Access Control Policy](https://docs.mulesoft.com/gateway/latest/policies-included-graphql-access-control).
- Local storage is now file-based instead of in-memory. State used by policies such as Rate Limiting and HTTP Caching are now retained when Omni Gateway is stopped or restarted.
- Configuration caching (control node) is now enabled by default. The `FLEX_DATASOURCE_CONTROL_NODE_ENABLED` environment variable now defaults to `true`. To disable it, set the variable to `false`.
    
    See [Configuring Omni Gateway Configuration Caching in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-replica-caching).
- The OpenID Connect OAuth 2.0 Token Enforcement policy now exposes the **Validated Token TTL** (`maxFederationExpirationTime`) and **Maximum Cache Entries** (`maxCacheSize`) settings in Connected Mode to control how long validated tokens are cached and how many entries are stored.
    
    See [OpenID Connect OAuth 2.0 Token Enforcement Policy](https://docs.mulesoft.com/gateway/latest/policies-included-openid-token-enforcement).
- The JWT Validation policy now supports OAuth 2.0 Protected Resource Metadata (RFC 9728). When enabled, the policy serves a discovery document at the `.well-known/oauth-protected-resource` endpoint and adds a `resource_metadata` hint to the `WWW-Authenticate` header of `401` responses, so clients can locate the authorization server that protects the API.
    
    See [JWT Validation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-jwt-validation).
- The Credential Injection OAuth 2.0 policy now supports adding custom parameters, such as `audience`, to the OAuth 2.0 token request body.
    
    See [Credential Injection OAuth 2.0 Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth).
- The Message Logging policy now supports data masking to detect and mask personally identifiable information (PII), such as email addresses, in log messages before they are written. You can select built-in PII types (Email, US SSN, Credit Card, and Phone Number) or add custom regex patterns. Data masking is available for both inbound and outbound message logging, and request and response bodies are forwarded to the upstream service unchanged.
    
    See [Message Logging Policy](https://docs.mulesoft.com/gateway/latest/policies-included-message-logging) and [Outbound Message Logging Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-message-logging).
- The Schema Validation policy now validates `multipart/form-data` requests against their OAS schema definitions, in addition to `application/json` request bodies.
    
    See [Schema Validation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-schema-validation).
- You can now configure the DNS refresh rate for upstream service clusters by setting the `FLEX_DNS_REFRESH_RATE` environment variable. The value is clamped between `5s` and `60s`, and defaults to `5s`.
- The `flexctl dump` CLI command now collects a full snapshot of the gateway’s runtime state into a single ZIP file, including resources, logs, and Envoy statistics. You can write the snapshot to a specific path or stream it to standard output.
    
    See [Troubleshooting with the CLI](https://docs.mulesoft.com/gateway/latest/troubleshoot-admin-api).
- The implementation of the DataWeave and SOAP policies is updated to improve policy performance, delivering higher throughput and lower latency.
- The `flexctl check http` command now produces curl-style verbose output, logging request and response headers with `>` and `<` prefixes and writing the response body to standard output for easier scripting and inspection.
- Flex Gateway deployments managed by Runtime Fabric for Kubernetes now support pod scheduling customizations (node selectors, tolerations, and affinity rules) defined through a KubernetesTemplate custom resource. Customizations take precedence over the corresponding chart-level settings when both are present.
- Omni Gateway Docker images are now based on Debian 13 Distroless.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>The SOAP Validation policy no longer leaks temporary directories during configuration delivery. It now loads schema files whose paths contain spaces.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23442789</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The WebSocket Connection Limit policy no longer omits rejected connections from the policy violations reported to Anypoint Monitoring.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23173354</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway no longer rejects valid requests when an API specification (OAS) uses a decimal <code>multipleOf</code> constraint (such as 0.01, 0.001, or 0.1).</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23192298</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer reports as ready when a deployment has failed (for example, when assets could not be downloaded), even when <code>--allow-envoy-errors</code>, <code>--allow-api-errors</code>, or <code>--allow-policy-errors</code> is set to true.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23543048</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway no longer hangs when its shared storage configuration changes while the gateway is running.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23573044</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway no longer fails to generate a valid FluentBit log configuration when a label used for log metadata (on the gateway, an API instance, or a service) has an empty value or contains spaces.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23147140</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway no longer panics when the <code>status</code> and <code>dump</code> endpoints are called before the gateway configuration is fully available during startup.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23950422</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-33818</p>
</li>
<li>
<p>CVE-2026-39821</p>
</li>
<li>
<p>CVE-2026-46600</p>
</li>
<li>
<p>CVE-2026-56853</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-56858</p>
</li>
<li>
<p>CVE-2026-56859</p>
</li>
<li>
<p>CVE-2026-56860</p>
</li>
<li>
<p>CVE-2026-56862</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-56864</p>
</li>
<li>
<p>CVE-2026-56865</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22733262</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-13-10)1.13.10

**December 11, 2026**

MuleSoft announces the release of Omni Gateway 1.13.10.

### What’s New

- The Message Logging and Outbound Message Logging policies now support data masking. Before a message is written to the log, the policy can mask built-in personally identifiable information (PII) types (Email, US SSN, Credit Card, and Phone Number) and values that match custom regular expressions.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>When multiple deployment versions arrive while the Control node is unavailable, the latest version now reports its final status (success or failed) to Anypoint Platform.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24680696</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you change the Redis shared storage settings in a <code>Configuration</code> resource (<a href="https://docs.mulesoft.com/gateway/latest/local-shared-storage-config" class="xref page">Local Mode</a>, <a href="https://docs.mulesoft.com/gateway/latest/conn-shared-storage-config" class="xref page">Connected Mode</a>), Omni Gateway now closes its previous Redis connections instead of leaving them open.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24818188</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Schema Validation policy no longer fails to apply when an OAS 3.0 specification includes <code>null</code> in the <code>enum</code> of a nullable <code>integer</code>, <code>number</code>, or <code>boolean</code> schema.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24409155</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When custom-claim validation is enabled, the JWT Validation policy no longer requires you to set <code>nonMandatoryCustomClaims</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24532054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A Selector PolicyBinding that includes nested DataWeave configuration now applies to every API instance instead of only the first.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24874974</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When one section of the connected-mode configuration is invalid, Omni Gateway now applies the valid sections.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25025575</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fluent Bit outputs no longer duplicate monitoring records after a failed delivery is retried.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22969914</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fluent Bit reloads no longer cause metering or system resource usage metrics data to be lost.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25221683</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-100290</p>
</li>
<li>
<p>CVE-2026-107493</p>
</li>
<li>
<p>CVE-2026-107494</p>
</li>
<li>
<p>CVE-2026-107496</p>
</li>
<li>
<p>CVE-2026-115819</p>
</li>
<li>
<p>CVE-2026-120666</p>
</li>
<li>
<p>CVE-2026-121482</p>
</li>
<li>
<p>CVE-2026-121757</p>
</li>
<li>
<p>CVE-2026-121758</p>
</li>
<li>
<p>CVE-2026-124024</p>
</li>
<li>
<p>CVE-2026-124709</p>
</li>
<li>
<p>CVE-2026-124851</p>
</li>
<li>
<p>CVE-2026-126765</p>
</li>
<li>
<p>CVE-2026-136270</p>
</li>
<li>
<p>CVE-2026-18374</p>
</li>
<li>
<p>CVE-2026-19499</p>
</li>
<li>
<p>CVE-2026-19542</p>
</li>
<li>
<p>CVE-2026-35190</p>
</li>
<li>
<p>CVE-2026-5435</p>
</li>
<li>
<p>CVE-2026-6238</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-6368</p>
</li>
<li>
<p>CVE-2026-6791</p>
</li>
<li>
<p>CVE-2026-77117</p>
</li>
<li>
<p>CVE-2026-80489</p>
</li>
<li>
<p>CVE-2026-84243</p>
</li>
<li>
<p>CVE-2026-84785</p>
</li>
<li>
<p>CVE-2026-84786</p>
</li>
<li>
<p>CVE-2026-8674</p>
</li>
<li>
<p>CVE-2026-86805</p>
</li>
<li>
<p>CVE-2026-88822</p>
</li>
<li>
<p>CVE-2026-88823</p>
</li>
<li>
<p>CVE-2026-89092</p>
</li>
<li>
<p>CVE-2026-95691</p>
</li>
<li>
<p>CVE-2026-95692</p>
</li>
<li>
<p>CVE-2026-95818</p>
</li>
<li>
<p>CVE-2026-97399</p>
</li>
<li>
<p>GHSA-q7gw-24fr-5p69</p>
</li>
<li>
<p>GHSA-vf52-ppm4-c35w</p>
</li>
<li>
<p>GO-2026-6975</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25040074, W-25040069</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-13-9)1.13.9

**November 17, 2026**

MuleSoft announces the release of Omni Gateway 1.13.9.

### What’s New

- You can now configure the Redis shared storage timeout and number of retries with the new optional `timeoutMilliseconds` and `maxRetries` fields in the `sharedStorage.redis` configuration resource. If you don’t set these fields, Omni Gateway uses a two-second timeout and one retry, instead of the previous five-second connect timeout, three-second read and write timeout, and three retries. To keep behavior similar to previous versions, set `timeoutMilliseconds: 3000` and `maxRetries: 3`.
- The Credential Injection API Key policy now supports removing specified headers, such as an existing `Authorization` header, from the request before injecting the credential.
- The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies now receive the consumer URL for protected resource metadata from the API instance’s configuration, so they no longer need to retrieve it from Anypoint API Manager.
- Envoy is now upgraded to version 1.37.11.
- The OpenTelemetry Collector is now upgraded to version 0.164.0.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Gateway no longer drops non-standard ports from the <code>Host</code> header sent to upstream services.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22512224</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer returns <code>404</code> responses for requests to an API instance whose address includes a domain and a non-default port (for example, <code><a href="http://orders.example.com:8081/" class="bare">http://orders.example.com:8081/</a></code>), and policies applied to those API instances now apply to the requests.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24767532</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Health Check policy now reports violations as blocked requests, so they’re counted as policy violations and trigger the configured alerts.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24513215</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies no longer return a <code>500</code> error when the introspection server responds with a <code>400</code> error. They now return a <code>401</code> error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24279775</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer rejects valid requests when an API specification (OAS) uses a decimal <code>multipleOf</code> constraint, such as 0.01, 0.001, or 0.1.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24696857</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-27171</p>
</li>
<li>
<p>CVE-2026-78659</p>
</li>
<li>
<p>CVE-2026-78660</p>
</li>
<li>
<p>CVE-2026-78663</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-78669</p>
</li>
<li>
<p>CVE-2026-85091</p>
</li>
<li>
<p>CVE-2026-97032</p>
</li>
<li>
<p>CVE-2026-116591</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24727246, W-24764986</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-13-8)1.13.8

**October 23, 2026**

MuleSoft announces the release of Omni Gateway 1.13.8.

### What’s New

- Custom PDK policies can now access an API instance’s configured consumer URL through `api.consumerUri` in API Context.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Gateway now rejects certificates chaining through known compromised eMudhra intermediate certificates.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24628768</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-35189</p>
</li>
<li>
<p>CVE-2026-35191</p>
</li>
<li>
<p>CVE-2026-42772</p>
</li>
<li>
<p>CVE-2026-54872</p>
</li>
<li>
<p>CVE-2026-54873</p>
</li>
<li>
<p>CVE-2026-54875</p>
</li>
<li>
<p>CVE-2026-72897</p>
</li>
<li>
<p>CVE-2026-56857</p>
</li>
<li>
<p>CVE-2026-56866</p>
</li>
<li>
<p>CVE-2026-78667</p>
</li>
<li>
<p>CVE-2026-84782</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-75804</p>
</li>
<li>
<p>CVE-2026-75805</p>
</li>
<li>
<p>CVE-2026-75806</p>
</li>
<li>
<p>CVE-2026-77696</p>
</li>
<li>
<p>CVE-2026-84784</p>
</li>
<li>
<p>CVE-2026-94439</p>
</li>
<li>
<p>CVE-2026-94440</p>
</li>
<li>
<p>CVE-2026-94448</p>
</li>
<li>
<p>CVE-2026-97030</p>
</li>
<li>
<p>CVE-2026-97031</p>
</li>
<li>
<p>CVE-2026-111943</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24624014</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-13-7)1.13.7

**October 21, 2026**

MuleSoft announces the release of Omni Gateway 1.13.7.

### What’s New

- Envoy is now upgraded to version 1.37.8.
- The Credential Injection API Key policy now supports DataWeave expressions to resolve the API key from request attributes or payloads at runtime.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Path normalization is now disabled by default. To enable it, set <code>FLEX_PATH_NORMALIZATION_ENABLED</code> to <code>true</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24443266</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway now uses <code>/var/tmp</code> for temporary files, avoiding failures in containers with a read-only root filesystem.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24279051</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Helm-generated inbound TLS bindings now apply the correct TLS-context precedence when APIs share a listener.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24511699</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer crashes during startup in disconnected Runtime Fabric deployments when platform logging, monitoring, or metering endpoints are unavailable.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24525793</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Header Injection policy no longer crashes Omni Gateway when a DataWeave string literal contains Unicode characters outside the Latin-1 range on AMD64 and ARM64 platforms.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24090265</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The JWT Validation, OpenID Connect OAuth 2.0 Token Enforcement, and OAuth 2.0 Token Introspection policies now preserve path segments and trailing slashes from consumer URLs when generating protected resource metadata URLs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24119444</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Injection Protection policy no longer incorrectly rejects legitimate multipart SOAP requests with binary attachments when body scanning is enabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24361237</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The JWT Validation policy now accepts RSA keys with padded base64url parameters in JWKS responses.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24309516</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control-node replicas now retry concurrent revision updates with backoff instead of failing deployments with a precondition error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24580345</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway now preserves component output during shutdown and no longer waits indefinitely when a descendant process keeps output streams open.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24129984, W-24141774</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-48521</p>
</li>
<li>
<p>CVE-2026-50572</p>
</li>
<li>
<p>CVE-2026-73511</p>
</li>
<li>
<p>CVE-2026-73512</p>
</li>
<li>
<p>CVE-2026-73513</p>
</li>
<li>
<p>CVE-2026-73546</p>
</li>
<li>
<p>CVE-2026-73547</p>
</li>
<li>
<p>CVE-2026-73548</p>
</li>
<li>
<p>CVE-2026-73549</p>
</li>
<li>
<p>CVE-2026-73550</p>
</li>
<li>
<p>CVE-2026-73551</p>
</li>
<li>
<p>CVE-2026-73552</p>
</li>
<li>
<p>CVE-2026-73553</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24456219, W-24578725</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-13-6)1.13.6

**September 24, 2026**

MuleSoft announces the release of Omni Gateway 1.13.6.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Updating <code>gateway.configuration</code> through the Omni Gateway Helm chart no longer causes a full pod rollout or removes the active configuration.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23969934</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Configuration caching (control node) reliability is improved, including Redis recovery, deployment status, and configuration synchronization.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22456427</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>FLEX_FLUENTBIT_OUTPUT_STORAGE_TOTAL_LIMIT_SIZE</code> environment variable now limits filesystem buffering for all Fluent Bit outputs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24062935</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Log records larger than 32 KB no longer split into separate lines that lose their logging metadata. Oversized records are truncated instead.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24055090</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway running in Connected Mode no longer sends duplicate runtime logs to Anypoint Platform after logging configuration changes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24037601</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Managed Omni Gateway deployments on Runtime Fabric no longer fail when the same image pull secret is supplied twice.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24195540</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Connect OAuth 2.0 Token Enforcement policy now correctly applies <code>defaultTLS.outboundPolicyCalls</code> to identity-provider token requests without applying those settings to Anypoint Platform connections.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24268807</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Basic Authentication: LDAP policy no longer includes sensitive authentication data in logs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24118398</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-14456</p>
</li>
<li>
<p>CVE-2026-14457</p>
</li>
<li>
<p>CVE-2026-18798</p>
</li>
<li>
<p>CVE-2026-33818</p>
</li>
<li>
<p>CVE-2026-39821</p>
</li>
<li>
<p>CVE-2026-46600</p>
</li>
<li>
<p>CVE-2026-5450</p>
</li>
<li>
<p>CVE-2026-54874</p>
</li>
<li>
<p>CVE-2026-56853</p>
</li>
<li>
<p>CVE-2026-56854</p>
</li>
<li>
<p>CVE-2026-56855</p>
</li>
<li>
<p>CVE-2026-56858</p>
</li>
<li>
<p>CVE-2026-56859</p>
</li>
<li>
<p>CVE-2026-56860</p>
</li>
<li>
<p>CVE-2026-56862</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-5928</p>
</li>
<li>
<p>CVE-2026-63072</p>
</li>
<li>
<p>CVE-2026-63073</p>
</li>
<li>
<p>CVE-2026-63074</p>
</li>
<li>
<p>CVE-2026-63075</p>
</li>
<li>
<p>CVE-2026-63076</p>
</li>
<li>
<p>CVE-2026-75803</p>
</li>
<li>
<p>CVE-2026-78662</p>
</li>
<li>
<p>CVE-2026-81870</p>
</li>
<li>
<p>CVE-2026-81871</p>
</li>
<li>
<p>CVE-2026-84303</p>
</li>
<li>
<p>CVE-2026-84304</p>
</li>
<li>
<p>CVE-2026-84445</p>
</li>
<li>
<p>GHSA-w67g-5rqw-f597</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24126253, W-24267883</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-13-5)1.13.5

**August 27, 2026**

MuleSoft announces the release of Omni Gateway 1.13.5.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Gateway running in Connected Mode no longer disconnects unexpectedly from Anypoint Platform under high-traffic conditions or when the remote server sends data without replying with protocol-level pong frames.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23560278</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Custom policies no longer crash Omni Gateway with a segmentation fault when a response payload is larger than the buffer limit (1 MB by default). Use the <code>FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES</code> environment variable to increase the buffer limit.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23692178</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Basic Authentication: LDAP policy no longer lets specially crafted usernames to manipulate the underlying LDAP search filter.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23573199</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Resetting Redis shared storage no longer fails with a cross-slot error in cluster-mode deployments (such as AWS ElastiCache).</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23687400</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node no longer discards synchronization state after 14 days to prevent inconsistencies when a gateway reconnects following an extended outage. If you upgrade from an earlier version, see <a href="https://docs.mulesoft.com/gateway/latest/gateway-upgrade#control-node-store-ttl" class="xref page">Configuration Caching (Control Node) Store Expiration After Upgrade</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23692384</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node Redis shared storage no longer grows without bound over time from historical configuration-change data.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23748466</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway running in Connected Mode no longer disrupts running pods when its registration credentials are renewed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23820257</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node no longer delays propagating a configuration update or logs a false inconsistency warning after a transient failure while committing that update.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23754016</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node no longer fails to apply deployment updates when multiple replicas write to the same resource at nearly the same time.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23748463, W-23748465</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Custom policies no longer cause a memory leak that can increase memory usage over time.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23941703</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer produces a malformed path predicate (such as a duplicate or missing slash) when a negative-lookahead path pattern is combined with an API base path.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23912976</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway running in Connected Mode no longer sends duplicate deployment-status updates to Anypoint Platform.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23862236</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The JWT Validation policy no longer bypasses the configured forward proxy when fetching JWKS keys.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23840697</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Credential Injection OAuth 2.0 policy no longer ignores the configured caching duration when the OAuth 2.0 provider’s token response omits the token expiration value.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23705875</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Rate Limiting SLA policy with distributed rate limiting enabled no longer crashes the gateway (WASM trap, returning a 503 error instead of 429) under Redis latency and high concurrency on the same SLA tier.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23652660</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies no longer forward the raw error response from the introspection server to the client.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23665332</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies no longer return a 503 error on all requests when the <code>exposeHeaders</code> option is enabled and a token claim’s name contains characters that aren’t valid in an HTTP header name.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23940967</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OAuth 2.0 Token Introspection policy no longer fails when the introspection URL includes an explicit default port.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23471294</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2022-27943</p>
</li>
<li>
<p>CVE-2025-27587</p>
</li>
<li>
<p>CVE-2026-41178</p>
</li>
<li>
<p>CVE-2026-42767</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-56852</p>
</li>
<li>
<p>CVE-2026-73500</p>
</li>
<li>
<p>GHSA-259r-337f-4rfw</p>
</li>
<li>
<p>GHSA-hrxh-6v49-42gf</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23490974, W-23559915, W-23735964, W-23862957</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-13-4)1.13.4

**July 23, 2026**

MuleSoft announces the release of Omni Gateway 1.13.4.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Policy initialization during Envoy configuration generation is now faster. Wasm module inspection and compilation are now cached across policies that share the same module.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23480384</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Configuration caching (control node) now works with AWS ElastiCache Serverless. Redis shared storage now uses the non-blocking <code>SCAN</code> command instead of <code>KEYS</code>. If your Redis access policy allows the <code>KEYS</code> command, update it to allow <code>SCAN</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23399906</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The SOAP Validation policy no longer leaks temporary directories during configuration delivery. It now loads schema files whose paths contain spaces.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23442789</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The contract collector now honors the <code>Retry-After</code> header and properly waits between polls when downloading API configurations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23460693</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The JSON Threat Protection policy now accepts valid JSON containing an escaped forward slash (<code>\/</code>), per RFC 8259.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23510751</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-34182</p>
</li>
<li>
<p>CVE-2026-34180</p>
</li>
<li>
<p>CVE-2026-45445</p>
</li>
<li>
<p>CVE-2026-45447</p>
</li>
<li>
<p>CVE-2026-7383</p>
</li>
<li>
<p>CVE-2026-9076</p>
</li>
<li>
<p>CVE-2026-39822</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-42504</p>
</li>
<li>
<p>CVE-2026-27145</p>
</li>
<li>
<p>CVE-2026-42766</p>
</li>
<li>
<p>CVE-2026-45446</p>
</li>
<li>
<p>CVE-2026-42505</p>
</li>
<li>
<p>CVE-2026-42507</p>
</li>
<li>
<p>CVE-2026-42770</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22698091</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-13-3)1.13.3

**July 8, 2026**

MuleSoft announces the release of Omni Gateway 1.13.3.

### What’s New

- Envoy is now upgraded to version 1.37.5.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Replicas no longer fail to receive configuration updates in Connected Mode when the hostname changed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23123632</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway now supports deployments in environments using non-standard IP address ranges (240.0.0.0/4).</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22771253</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The handling of rate-limited responses when downloading API configurations is now improved to reduce failures during high-traffic periods.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23202349</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The readiness probe accuracy is now improved to ensure Omni Gateway only reports as ready when all API configurations are successfully loaded and available for processing traffic. Set <code>--allow-api-errors</code> to <code>false</code> to enable this behavior.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23297348</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The XML Threat Protection policy now correctly validates and processes XML payloads.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18172654</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SLA tier tracking across authentication policies (Client ID Enforcement, JWT Validation) and Rate Limiting SLA policy is now improved for better analytics and governance.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22937088</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Injection Protection policy pattern matching is now improved for better threat detection accuracy.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22693332</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The SOAP Schema Validation policy now correctly processes requests containing nested XOP elements in MTOM payloads</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21779437</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-34182</p>
</li>
<li>
<p>CVE-2026-45447</p>
</li>
<li>
<p>CVE-2026-34180</p>
</li>
<li>
<p>CVE-2026-7383</p>
</li>
<li>
<p>CVE-2026-45445</p>
</li>
<li>
<p>CVE-2026-9076</p>
</li>
<li>
<p>CVE-2026-47774</p>
</li>
<li>
<p>CVE-2026-47220</p>
</li>
<li>
<p>CVE-2026-48706</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-48042</p>
</li>
<li>
<p>CVE-2026-48044</p>
</li>
<li>
<p>CVE-2026-47204</p>
</li>
<li>
<p>CVE-2026-47221</p>
</li>
<li>
<p>CVE-2026-48497</p>
</li>
<li>
<p>CVE-2026-48743</p>
</li>
<li>
<p>CVE-2026-27145</p>
</li>
<li>
<p>CVE-2026-42504</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22698091</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-13-2)1.13.2

**June 6, 2026**

MuleSoft announces the release of Omni Gateway 1.13.2.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Logging for the <code>flexctl</code> readiness probe is now improved.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21615708</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>statsEvictionInterval</code> configuration is now added to Envoy bootstrap.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22545512</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies now properly populate the <code>authentication.principal</code> property.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22696442</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Injection Protection Policy now allows you to apply a policy that uses only custom protections.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22491337</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>VE-2025-15281</p>
</li>
<li>
<p>CVE-2026-0861</p>
</li>
<li>
<p>CVE-2026-0915</p>
</li>
<li>
<p>CVE-2026-25680</p>
</li>
<li>
<p>CVE-2026-25681</p>
</li>
<li>
<p>CVE-2026-27136</p>
</li>
<li>
<p>CVE-2026-32952</p>
</li>
<li>
<p>CVE-2026-33814</p>
</li>
<li>
<p>CVE-2026-39821</p>
</li>
<li>
<p>CVE-2026-39824</p>
</li>
<li>
<p>CVE-2026-39827</p>
</li>
<li>
<p>CVE-2026-39828</p>
</li>
<li>
<p>CVE-2026-39829</p>
</li>
<li>
<p>CVE-2026-39830</p>
</li>
<li>
<p>CVE-2026-39831</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-39832</p>
</li>
<li>
<p>CVE-2026-39833</p>
</li>
<li>
<p>CVE-2026-39834</p>
</li>
<li>
<p>CVE-2026-39835</p>
</li>
<li>
<p>CVE-2026-4046</p>
</li>
<li>
<p>CVE-2026-42502</p>
</li>
<li>
<p>CVE-2026-42506</p>
</li>
<li>
<p>CVE-2026-42508</p>
</li>
<li>
<p>CVE-2026-4437</p>
</li>
<li>
<p>CVE-2026-4438</p>
</li>
<li>
<p>CVE-2026-46595</p>
</li>
<li>
<p>CVE-2026-46597</p>
</li>
<li>
<p>CVE-2026-46598</p>
</li>
<li>
<p>CVE-2026-4878</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22698091</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-13-1)1.13.1

**May 20, 2026**

MuleSoft announces the release of Omni Gateway 1.13.1.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>The OpenTelemetry Collector now correctly starts in environments (such as Google Cloud Run) that were previously failing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22419420</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The configuration caching (control-node) temporal inconsistency in the watcher and notifier is now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21484884</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>flexctl dump</code> error message is now improved when redis is unavailable.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22365034</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Contract resiliency for PDK now improves resource usage.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22048194</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-33811</p>
</li>
<li>
<p>CVE-2026-33814</p>
</li>
<li>
<p>CVE-2026-39820</p>
</li>
<li>
<p>CVE-2026-39836</p>
</li>
<li>
<p>CVE-2026-42499</p>
</li>
<li>
<p>CVE-2026-42501</p>
</li>
<li>
<p>CVE-2026-39817</p>
</li>
<li>
<p>CVE-2026-39819</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-39823</p>
</li>
<li>
<p>CVE-2026-39825</p>
</li>
<li>
<p>CVE-2026-39826</p>
</li>
<li>
<p>GHSA-8rm2-7qqf-34qm</p>
</li>
<li>
<p>GHSA-wg65-39gg-5wfj</p>
</li>
<li>
<p>GHSA-fw8g-cg8f-9j28</p>
</li>
<li>
<p>GHSA-vffh-x6r8-xx99</p>
</li>
<li>
<p>GHSA-wg65-39gg-5wfj</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22478633, W-22478649, W-22478660, W-22478666, W-22478702, W-22509993, W-22509992, W-22477420, W-22477544, W-22509994, W-22509995</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-13-0)1.13.0

**May 11, 2026**

MuleSoft announces the release of Omni Gateway 1.13.0.

### What’s New

- Flex Gateway is now named to Omni Gateway.
    
    Currently, this is a non-breaking change and only cosmetically affects the UI and documentation. This change shouldn’t affect CI/CD pipelines. There are no changes to these areas:
    
    - Anypoint Platform CLI
    - Anypoint Platform APIs
    - Logging
    - Environment variables
    - Documentation URL links
    - MCP tool names
- Omni Gateway now supports GraphQL APIs.
    
    To add a GraphQL API to Omni Gateway, see [Adding an Omni Gateway API Instance](https://docs.mulesoft.com/api-manager/latest/create-instance-task-flex).
- Omni Gateway now provides these policies to support GraphQL APIs:
    
    - [GraphQL Schema Validation](https://docs.mulesoft.com/gateway/latest/policies-included-graphql-schema-validation): Validates incoming GraphQL operations against a GraphQL schema definition
    - [GraphQL Introspection Control](https://docs.mulesoft.com/gateway/latest/policies-included-graphql-introspection-control): Blocks or allows requests that access the `_schema_`_,_ `type`, and `__typename` GraphQL meta fields
    - [GraphQL Operation Limits](https://docs.mulesoft.com/gateway/latest/policies-included-graphql-operation-limits): Limits GraphQL operation depth, aliases, root fields, and directives
    - [GraphQL Static Query Complexity](https://docs.mulesoft.com/gateway/latest/policies-included-graphql-static-query-complexity): Calculates query complexity and blocks requests that exceed the defined budget
- Omni Gateway now supports WebSocket APIs.
    
    To add a WebSocket API to Omni Gateway, see [Adding an Omni Gateway API Instance](https://docs.mulesoft.com/api-manager/latest/create-instance-task-flex).
- Omni Gateway now provides the [WebSocket Connection Limit](https://docs.mulesoft.com/gateway/latest/policies-included-websocket-connection-limit) to limit the number of simultaneous WebSocket connections that each API instance allows.
- Omni Gateway is now supported in CloudHub 2.0 shared spaces.
    
    To deploy a gateway to a shared space, see [Deploy a Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/gateway-managed-set-up).
- Managed Omni Gateways deployed to CloudHub 2.0 private spaces now provide the **Cluster endpoint** for traffic internal to the cluster to bypass the CloudHub 2.0 ingress.
    
    See [Managed Omni Gateway Endpoints](https://docs.mulesoft.com/gateway/latest/gateway-managed-set-up#managed-omni-gateway-endpoints).
- MCP Bridge now provides an improved creation experience.
    
    See [Adding an MCP Bridge Instance](https://docs.mulesoft.com/api-manager/latest/create-instance-task-mcp-bridge).
- Omni Gateway now supports conditional policy application for inbound policies to apply policies to specific methods, URI paths, hosts, and headers. Outbound policies support conditional policy application for specific methods and headers.
    
    See [Apply Inbound Omni Gateway Policies](https://docs.mulesoft.com/gateway/latest/gateway-secure-conn#apply-inbound-policy).
- Envoy is now upgrade to version 1.37.2.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Contracts are no longer dropped when the client secret is null.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21177259</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OAuth 2.0 Token Introspection policy now correctly retrieves contracts when <code>skip_client_id_validation</code> is <code>true</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21371313</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Readiness signal errors in the OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21526778</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When <code>FLEX_DATASOURCE_CONTROL_NODE_ENABLED=true</code>, Connected Mode Omni Gateway can now scale up if Anypoint is unavailable.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22300290</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CORS policy now supports wildcard (*) origins.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19971117</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-14)1.12.14

**December 11, 2026**

MuleSoft announces the release of Omni Gateway 1.12.14.

### What’s New

- The Message Logging and Outbound Message Logging policies now support data masking. Before a message is written to the log, the policy can mask built-in personally identifiable information (PII) types (Email, US SSN, Credit Card, and Phone Number) and values that match custom regular expressions.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>When multiple deployment versions arrive while the Control node is unavailable, the latest version now reports its final status (success or failed) to Anypoint Platform.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24680696</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you change the Redis shared storage settings in a <code>Configuration</code> resource (<a href="https://docs.mulesoft.com/gateway/latest/local-shared-storage-config" class="xref page">Local Mode</a>, <a href="https://docs.mulesoft.com/gateway/latest/conn-shared-storage-config" class="xref page">Connected Mode</a>), Omni Gateway now closes its previous Redis connections instead of leaving them open.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24818188</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Schema Validation policy no longer fails to apply when an OAS 3.0 specification includes <code>null</code> in the <code>enum</code> of a nullable <code>integer</code>, <code>number</code>, or <code>boolean</code> schema.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24409155</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A Selector PolicyBinding that includes nested DataWeave configuration now applies to every API instance instead of only the first.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24874974</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When one section of the connected-mode configuration is invalid, Omni Gateway now applies the valid sections.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25025575</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fluent Bit outputs no longer duplicate monitoring records after a failed delivery is retried.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22969914</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fluent Bit reloads no longer cause metering or system resource usage metrics data to be lost.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25221683</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-100290</p>
</li>
<li>
<p>CVE-2026-107493</p>
</li>
<li>
<p>CVE-2026-107494</p>
</li>
<li>
<p>CVE-2026-107496</p>
</li>
<li>
<p>CVE-2026-115819</p>
</li>
<li>
<p>CVE-2026-120666</p>
</li>
<li>
<p>CVE-2026-121482</p>
</li>
<li>
<p>CVE-2026-121757</p>
</li>
<li>
<p>CVE-2026-121758</p>
</li>
<li>
<p>CVE-2026-124024</p>
</li>
<li>
<p>CVE-2026-124709</p>
</li>
<li>
<p>CVE-2026-124851</p>
</li>
<li>
<p>CVE-2026-126765</p>
</li>
<li>
<p>CVE-2026-136270</p>
</li>
<li>
<p>CVE-2026-18374</p>
</li>
<li>
<p>CVE-2026-19499</p>
</li>
<li>
<p>CVE-2026-19542</p>
</li>
<li>
<p>CVE-2026-35190</p>
</li>
<li>
<p>CVE-2026-5435</p>
</li>
<li>
<p>CVE-2026-6238</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-6368</p>
</li>
<li>
<p>CVE-2026-6791</p>
</li>
<li>
<p>CVE-2026-77117</p>
</li>
<li>
<p>CVE-2026-80489</p>
</li>
<li>
<p>CVE-2026-84243</p>
</li>
<li>
<p>CVE-2026-84785</p>
</li>
<li>
<p>CVE-2026-84786</p>
</li>
<li>
<p>CVE-2026-8674</p>
</li>
<li>
<p>CVE-2026-86805</p>
</li>
<li>
<p>CVE-2026-88822</p>
</li>
<li>
<p>CVE-2026-88823</p>
</li>
<li>
<p>CVE-2026-89092</p>
</li>
<li>
<p>CVE-2026-95691</p>
</li>
<li>
<p>CVE-2026-95692</p>
</li>
<li>
<p>CVE-2026-95818</p>
</li>
<li>
<p>CVE-2026-97399</p>
</li>
<li>
<p>GHSA-q7gw-24fr-5p69</p>
</li>
<li>
<p>GHSA-vf52-ppm4-c35w</p>
</li>
<li>
<p>GO-2026-6975</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25040074, W-25040069</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-13)1.12.13

**November 17, 2026**

MuleSoft announces the release of Omni Gateway 1.12.13.

### What’s New

- You can now configure the Redis shared storage timeout and number of retries with the new optional `timeoutMilliseconds` and `maxRetries` fields in the `sharedStorage.redis` configuration resource. If you don’t set these fields, Omni Gateway uses a two-second timeout and one retry, instead of the previous five-second connect timeout, three-second read and write timeout, and three retries. To keep behavior similar to previous versions, set `timeoutMilliseconds: 3000` and `maxRetries: 3`.
- The Credential Injection API Key policy now supports removing specified headers, such as an existing `Authorization` header, from the request before injecting the credential.
- The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies now receive the consumer URL for protected resource metadata from the API instance’s configuration, so they no longer need to retrieve it from Anypoint API Manager.
- Envoy is now upgraded to version 1.35.13.
- The OpenTelemetry Collector is now upgraded to version 0.164.0.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Gateway no longer drops non-standard ports from the <code>Host</code> header sent to upstream services.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22512224</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer returns <code>404</code> responses for requests to an API instance whose address includes a domain and a non-default port (for example, <code><a href="http://orders.example.com:8081/" class="bare">http://orders.example.com:8081/</a></code>), and policies applied to those API instances now apply to the requests.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24767532</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Health Check policy now reports violations as blocked requests, so they’re counted as policy violations and trigger the configured alerts.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24513215</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies no longer return a <code>500</code> error when the introspection server responds with a <code>400</code> error. They now return a <code>401</code> error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24279775</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer rejects valid requests when an API specification (OAS) uses a decimal <code>multipleOf</code> constraint, such as 0.01, 0.001, or 0.1.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24696857</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-27171</p>
</li>
<li>
<p>CVE-2026-47204</p>
</li>
<li>
<p>CVE-2026-47207</p>
</li>
<li>
<p>CVE-2026-47221</p>
</li>
<li>
<p>CVE-2026-47692</p>
</li>
<li>
<p>CVE-2026-47774</p>
</li>
<li>
<p>CVE-2026-47775</p>
</li>
<li>
<p>CVE-2026-47778</p>
</li>
<li>
<p>CVE-2026-48042</p>
</li>
<li>
<p>CVE-2026-48044</p>
</li>
<li>
<p>CVE-2026-48497</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-48706</p>
</li>
<li>
<p>CVE-2026-48743</p>
</li>
<li>
<p>CVE-2026-78659</p>
</li>
<li>
<p>CVE-2026-78660</p>
</li>
<li>
<p>CVE-2026-78663</p>
</li>
<li>
<p>CVE-2026-78669</p>
</li>
<li>
<p>CVE-2026-85091</p>
</li>
<li>
<p>CVE-2026-97032</p>
</li>
<li>
<p>CVE-2026-116591</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24727246, W-24749333, W-24764986</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-12)1.12.12

**October 23, 2026**

MuleSoft announces the release of Omni Gateway 1.12.12.

### What’s New

- Custom PDK policies can now access an API instance’s configured consumer URL through `api.consumerUri` in API Context.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Gateway now rejects certificates chaining through known compromised eMudhra intermediate certificates.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24628768</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-35189</p>
</li>
<li>
<p>CVE-2026-35191</p>
</li>
<li>
<p>CVE-2026-42772</p>
</li>
<li>
<p>CVE-2026-54872</p>
</li>
<li>
<p>CVE-2026-54873</p>
</li>
<li>
<p>CVE-2026-54875</p>
</li>
<li>
<p>CVE-2026-72897</p>
</li>
<li>
<p>CVE-2026-56857</p>
</li>
<li>
<p>CVE-2026-56866</p>
</li>
<li>
<p>CVE-2026-78667</p>
</li>
<li>
<p>CVE-2026-84782</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-75804</p>
</li>
<li>
<p>CVE-2026-75805</p>
</li>
<li>
<p>CVE-2026-75806</p>
</li>
<li>
<p>CVE-2026-77696</p>
</li>
<li>
<p>CVE-2026-84784</p>
</li>
<li>
<p>CVE-2026-94439</p>
</li>
<li>
<p>CVE-2026-94440</p>
</li>
<li>
<p>CVE-2026-94448</p>
</li>
<li>
<p>CVE-2026-97030</p>
</li>
<li>
<p>CVE-2026-97031</p>
</li>
<li>
<p>CVE-2026-111943</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24624014</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-11)1.12.11

**October 21, 2026**

MuleSoft announces the release of Omni Gateway 1.12.11.

### What’s New

- The Credential Injection API Key policy now supports DataWeave expressions to resolve the API key from request attributes or payloads at runtime.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Path normalization is now disabled by default. To enable it, set <code>FLEX_PATH_NORMALIZATION_ENABLED</code> to <code>true</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24443266</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway now uses <code>/var/tmp</code> for temporary files, avoiding failures in containers with a read-only root filesystem.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24279051</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Helm-generated inbound TLS bindings now apply the correct TLS-context precedence when APIs share a listener.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24511699</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer crashes during startup in disconnected Runtime Fabric deployments when platform logging, monitoring, or metering endpoints are unavailable.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24525793</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Header Injection policy no longer crashes Omni Gateway when a DataWeave string literal contains Unicode characters outside the Latin-1 range on AMD64 and ARM64 platforms.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24090265</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control-node replicas now retry concurrent revision updates with backoff instead of failing deployments with a precondition error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24580345</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway now preserves component output during shutdown and no longer waits indefinitely when a descendant process keeps output streams open.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24129984, W-24141774</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-10)1.12.10

**September 25, 2026**

MuleSoft announces the release of Omni Gateway 1.12.10.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Configuration caching (control node) reliability is improved, including Redis recovery, deployment status, and configuration synchronization.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22456427</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>FLEX_FLUENTBIT_OUTPUT_STORAGE_TOTAL_LIMIT_SIZE</code> environment variable now limits filesystem buffering for all Fluent Bit outputs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24062935</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer splits log entries longer than 8 KB into continuation lines that can be misclassified. Lines up to 32 KB are preserved, and longer lines are truncated and marked.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24055090</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Managed Omni Gateway deployments on Runtime Fabric no longer fail when the same image pull secret is supplied by both Gateway Manager and Runtime Fabric.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24195540</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-14456</p>
</li>
<li>
<p>CVE-2026-14457</p>
</li>
<li>
<p>CVE-2026-18798</p>
</li>
<li>
<p>CVE-2026-33818</p>
</li>
<li>
<p>CVE-2026-39821</p>
</li>
<li>
<p>CVE-2026-46600</p>
</li>
<li>
<p>CVE-2026-5450</p>
</li>
<li>
<p>CVE-2026-54874</p>
</li>
<li>
<p>CVE-2026-56853</p>
</li>
<li>
<p>CVE-2026-56854</p>
</li>
<li>
<p>CVE-2026-56855</p>
</li>
<li>
<p>CVE-2026-56858</p>
</li>
<li>
<p>CVE-2026-56859</p>
</li>
<li>
<p>CVE-2026-56860</p>
</li>
<li>
<p>CVE-2026-56862</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-5928</p>
</li>
<li>
<p>CVE-2026-63072</p>
</li>
<li>
<p>CVE-2026-63073</p>
</li>
<li>
<p>CVE-2026-63074</p>
</li>
<li>
<p>CVE-2026-63075</p>
</li>
<li>
<p>CVE-2026-63076</p>
</li>
<li>
<p>CVE-2026-75803</p>
</li>
<li>
<p>CVE-2026-78662</p>
</li>
<li>
<p>CVE-2026-81870</p>
</li>
<li>
<p>CVE-2026-81871</p>
</li>
<li>
<p>CVE-2026-84303</p>
</li>
<li>
<p>CVE-2026-84304</p>
</li>
<li>
<p>CVE-2026-84445</p>
</li>
<li>
<p>GHSA-w67g-5rqw-f597</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24126253, W-24267883</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-9)1.12.9

**August 27, 2026**

MuleSoft announces the release of Omni Gateway 1.12.9.

### What’s New

- The OpenTelemetry Collector is now upgraded to version 0.158.0.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Gateway running in Connected Mode no longer disconnects unexpectedly from Anypoint Platform under high-traffic conditions or when the remote server sends data without replying with protocol-level pong frames.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23560278</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Custom policies no longer crash Omni Gateway with a segmentation fault when a response payload is larger than the buffer limit (1 MB by default). Use the <code>FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES</code> environment variable to increase the buffer limit.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23692178</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Basic Authentication: LDAP policy no longer lets specially crafted usernames to manipulate the underlying LDAP search filter.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23573199</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Resetting Redis shared storage no longer fails with a cross-slot error in cluster-mode deployments (such as AWS ElastiCache).</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23687400</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node no longer discards synchronization state after 14 days to prevent inconsistencies when a gateway reconnects following an extended outage. If you upgrade from an earlier version, see <a href="https://docs.mulesoft.com/gateway/latest/gateway-upgrade#control-node-store-ttl" class="xref page">Configuration Caching (Control Node) Store Expiration After Upgrade</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23692384</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node Redis shared storage no longer grows without bound over time from historical configuration-change data.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23748466</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The configuration caching (control-node) temporal inconsistency in the watcher and notifier is now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21764662</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway running in Connected Mode no longer disrupts running pods when its registration credentials are renewed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23820257</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node no longer delays propagating a configuration update or logs a false inconsistency warning after a transient failure while committing that update.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23754016</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node no longer fails to apply deployment updates when multiple replicas write to the same resource at nearly the same time.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23748463, W-23748465</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Custom policies no longer cause a memory leak that can increase memory usage over time.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23941703</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer produces a malformed path predicate (such as a duplicate or missing slash) when a negative-lookahead path pattern is combined with an API base path.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23912976</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Credential Injection OAuth 2.0 policy no longer ignores the configured caching duration when the OAuth 2.0 provider’s token response omits the token expiration value.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23705875</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Rate Limiting SLA policy with distributed rate limiting enabled no longer crashes the gateway (WASM trap, returning a 503 error instead of 429) under Redis latency and high concurrency on the same SLA tier.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23652660</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies no longer forward the raw error response from the introspection server to the client.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23665332</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies no longer return a 503 error on all requests when the <code>exposeHeaders</code> option is enabled and a token claim’s name contains characters that aren’t valid in an HTTP header name.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23940967</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The contract collector now honors the <code>Retry-After</code> header and properly waits between polls when downloading API configurations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23460693</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OAuth 2.0 Token Introspection policy no longer fails when the introspection URL includes an explicit default port.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23471294</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2022-27943</p>
</li>
<li>
<p>CVE-2025-27587</p>
</li>
<li>
<p>CVE-2026-41178</p>
</li>
<li>
<p>CVE-2026-42767</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-56852</p>
</li>
<li>
<p>CVE-2026-73500</p>
</li>
<li>
<p>GHSA-259r-337f-4rfw</p>
</li>
<li>
<p>GHSA-hrxh-6v49-42gf</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23490974, W-23559915, W-23862957</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-8)1.12.8

**July 21, 2026**

MuleSoft announces the release of Omni Gateway 1.12.8.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Replicas no longer fail to receive configuration updates in Connected Mode when the hostname changed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23123632</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway now supports deployments in environments using non-standard IP address ranges (240.0.0.0/4).</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22771253</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The handling of rate-limited responses when downloading API configurations is now improved to reduce failures during high-traffic periods.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23202349</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The readiness probe accuracy is now improved to ensure Omni Gateway only reports as ready when all API configurations are successfully loaded and available for processing traffic. Set <code>--allow-api-errors</code> to <code>false</code> to enable this behavior.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23297348</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The XML Threat Protection policy now correctly validates and processes XML payloads.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18172654</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Injection Protection policy pattern matching is now improved for better threat detection accuracy.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22693332</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP retry logic now drains response bodies between retry attempts to prevent connection pool exhaustion.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23252601</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Configuration caching (control node) now works with AWS ElastiCache Serverless. Redis shared storage now uses the non-blocking <code>SCAN</code> command instead of <code>KEYS</code>. If your Redis access policy allows the <code>KEYS</code> command, update it to allow <code>SCAN</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23399906</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Policy initialization during Envoy configuration generation is now faster. Wasm module inspection and compilation are now cached across policies that share the same module.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23480384</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-34182</p>
</li>
<li>
<p>CVE-2026-34180</p>
</li>
<li>
<p>CVE-2026-45445</p>
</li>
<li>
<p>CVE-2026-45447</p>
</li>
<li>
<p>CVE-2026-7383</p>
</li>
<li>
<p>CVE-2026-9076</p>
</li>
<li>
<p>CVE-2026-39822</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-42504</p>
</li>
<li>
<p>CVE-2026-27145</p>
</li>
<li>
<p>CVE-2026-42766</p>
</li>
<li>
<p>CVE-2026-45446</p>
</li>
<li>
<p>CVE-2026-42505</p>
</li>
<li>
<p>CVE-2026-42507</p>
</li>
<li>
<p>CVE-2026-42770</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22698091</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-7)1.12.7

**June 6, 2026**

MuleSoft announces the release of Anypoint Omni Gateway 1.12.7.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>The principal is no longer always null in the authentication object for OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22696442</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>VE-2025-15281</p>
</li>
<li>
<p>CVE-2026-0861</p>
</li>
<li>
<p>CVE-2026-0915</p>
</li>
<li>
<p>CVE-2026-25680</p>
</li>
<li>
<p>CVE-2026-25681</p>
</li>
<li>
<p>CVE-2026-27136</p>
</li>
<li>
<p>CVE-2026-32952</p>
</li>
<li>
<p>CVE-2026-33814</p>
</li>
<li>
<p>CVE-2026-39821</p>
</li>
<li>
<p>CVE-2026-39824</p>
</li>
<li>
<p>CVE-2026-39827</p>
</li>
<li>
<p>CVE-2026-39828</p>
</li>
<li>
<p>CVE-2026-39829</p>
</li>
<li>
<p>CVE-2026-39830</p>
</li>
<li>
<p>CVE-2026-39831</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-39832</p>
</li>
<li>
<p>CVE-2026-39833</p>
</li>
<li>
<p>CVE-2026-39834</p>
</li>
<li>
<p>CVE-2026-39835</p>
</li>
<li>
<p>CVE-2026-4046</p>
</li>
<li>
<p>CVE-2026-42502</p>
</li>
<li>
<p>CVE-2026-42506</p>
</li>
<li>
<p>CVE-2026-42508</p>
</li>
<li>
<p>CVE-2026-4437</p>
</li>
<li>
<p>CVE-2026-4438</p>
</li>
<li>
<p>CVE-2026-46595</p>
</li>
<li>
<p>CVE-2026-46597</p>
</li>
<li>
<p>CVE-2026-46598</p>
</li>
<li>
<p>CVE-2026-4878</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22698091</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-6)1.12.6

**May 20, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.12.6.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>The OpenTelemetry Collector now correctly starts in environments (such as Google Cloud Run) that were previously failing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22419420</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The configuration caching (control-node) temporal inconsistency in the watcher and notifier is now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21484884</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>flexctl dump</code> error message is now improved when redis is unavailable.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22365034</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Injection Protection Policy now allows you to apply a policy that only uses custom protections.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22491337</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Contract resiliency for PDK now improves resource usage.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22048194</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-33811</p>
</li>
<li>
<p>CVE-2026-33814</p>
</li>
<li>
<p>CVE-2026-39820</p>
</li>
<li>
<p>CVE-2026-39836</p>
</li>
<li>
<p>CVE-2026-42499</p>
</li>
<li>
<p>CVE-2026-42501</p>
</li>
<li>
<p>CVE-2026-39817</p>
</li>
<li>
<p>CVE-2026-39819</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-39823</p>
</li>
<li>
<p>CVE-2026-39825</p>
</li>
<li>
<p>CVE-2026-39826</p>
</li>
<li>
<p>GHSA-8rm2-7qqf-34qm</p>
</li>
<li>
<p>GHSA-wg65-39gg-5wfj</p>
</li>
<li>
<p>GHSA-fw8g-cg8f-9j28</p>
</li>
<li>
<p>GHSA-vffh-x6r8-xx99</p>
</li>
<li>
<p>GHSA-wg65-39gg-5wfj</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22478633, W-22478649, W-22478660, W-22478666, W-22478702, W-22509993, W-22509992, W-22477420, W-22477544, W-22509994, W-22509995</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-5)1.12.5

**May 7, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.12.5.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>MCP and A2A metrics are now reported correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22346105</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OAuth 2.0 Token Introspection and OpenID Connect OAuth 2.0 Token Enforcement policies now correctly use the consumer URL for protected resource metadata.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22215222</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-4)1.12.4

**April 29, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.12.4.

### What’s New

- Envoy is now updated to version 1.35.10.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22139443</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-3)1.12.3

**April 22, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.12.3.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22028896</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The DataWeave <code>--</code> operator now correctly removes entries from an object.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21643871</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Policy now correctly sends identity provider credentials in the header instead of the body.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22061343</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Rate Limiting policies now correctly distribute the quota between replicas when distributed rate-limiting is enabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22108203</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-2)1.12.2

**March 31, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.12.2.

### What’s New

- The [OAuth 2.0 Token Introspection Policy](https://docs.mulesoft.com/gateway/latest/policies-included-oauth-token-introspection) and [OpenID Connect OAuth 2.0 Token Enforcement Policy](https://docs.mulesoft.com/gateway/latest/policies-included-openid-token-enforcement) now support the OAuth 2.0 discovery flow and parameters required for MCP clients.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21668427</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When making outbound requests from policies, the port is no longer included in the request authority unless the port is explicitly specified in the target URL.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21471214</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-1)1.12.1

**March 2, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.12.1.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Managed Flex Gateway deployed on CloudHub 2.0 no longer produces UDP log errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21361063</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-12-0)1.12.0

**February 25, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.12.0.

### What’s New

- Managed Flex Gateway now supports Runtime Fabric deployments.
    
    See [Deploying Managed Flex Gateway on Runtime Fabric](https://docs.mulesoft.com/gateway/latest/gateway-managed-set-up#rtf).
- Extra Large Managed Flex Gateway is now available for production purposes with higher throughput and more process demanding policies.
    
    To learn more about the performance metrics for Extra Large Managed Flex Gateway, see [Managed Flex Gateway Limits and Performance Metrics](https://docs.mulesoft.com/gateway/latest/review-prerequisites#managed-flex-gateway-limits).
- Flex Gateway now supports creating an MCP Bridge to expose API instances as an MCP server.
    
    See [Adding an MCP Bridge Instance](https://docs.mulesoft.com/api-manager/latest/create-instance-task-mcp-bridge).
- These DataWeave policies are added to modify and filter requests:
    
    - [DataWeave Body Transformation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-dataweave-body-transformation): Transforms request or response body content with a DataWeave script
    - [DataWeave Headers Transformation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-dataweave-headers-transformation): Transforms request or response headers with a DataWeave script
    - [DataWeave Request Filter Policy](https://docs.mulesoft.com/gateway/latest/policies-included-dataweave-request-filter): Filters requests by using a DataWeave script
- A Credential Injection JWT Generation policy is added to generate and inject JWT tokens into outgoing requests.
    
    See [Credential Injection JWT Generation Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-jwt-generation).
- A Injection Protection policy is added to scan incoming request headers, path, query string, and body for SQL injection, XSS (Cross-Site Scripting), and custom injection attacks.
    
    See [Injection Protection Policy](https://docs.mulesoft.com/gateway/latest/policies-included-injection-protection).
- Functionality is added to configure TLS for outgoing HTTP requests from Self-Managed Flex Gateway policies.
    
    See [Configuring TLS for Outgoing Policy Requests](https://docs.mulesoft.com/gateway/latest/policies-tls-configuration).
- Managed Flex Gateway and Self-Managed Flex Gateway running in Connected Mode now provides the **Runtime Configuration** tab in Runtime Manager to configure and edit logging, tracing, timeouts, circuit breakers, probes, and other runtime properties.
- SOAP APIs now support Payloads over 1MB.
- Managed Flex Gateway replicas now communicate directly with each other for real-time sharing of HTTP caching and rate limiting data instead of using Object Storage V2.
    
    See [Managed Omni Gateway High Availability and Disaster Recovery Deployments](https://docs.mulesoft.com/gateway/latest/gateway-architecture-managed-dr-ha).
- Flex Gateway now supports `dw::Core::--` DataWeave functions.
    
    See [\-- Functions](https://docs.mulesoft.com/gateway/latest/policies-dataweave-support#available-minus-operators).

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>The SOAP Schema Validation Policy no longer intermittently bypasses validation</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20173820</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway no longer has a usage mismatch when using an HTTP probe.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20278837</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway now retries to download contracts from Anypoint Platform after failure.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20435629</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway no longer has temporary request failures during API specification (OAS) updates.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20646216</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JSON Threat Protection Policy no longer rejects numeric exponential notation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21186984</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21188054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway no longer loses metric data when A2A and MCP policies are applied.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21016899</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-21)1.9.21

**December 11, 2026**

MuleSoft announces the release of Omni Gateway 1.9.21.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>When multiple deployment versions arrive while the Control node is unavailable, the latest version now reports its final status (success or failed) to Anypoint Platform.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24680696</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Schema Validation policy no longer fails to apply when an OAS 3.0 specification includes <code>null</code> in the <code>enum</code> of a nullable <code>integer</code>, <code>number</code>, or <code>boolean</code> schema.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24409155</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A Selector PolicyBinding that includes nested DataWeave configuration now applies to every API instance instead of only the first.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24874974</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When one section of the connected-mode configuration is invalid, Omni Gateway now applies the valid sections.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25025575</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fluent Bit outputs no longer duplicate monitoring records after a failed delivery is retried.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22969914</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fluent Bit reloads no longer cause metering or system resource usage metrics data to be lost.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25221683</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-115819</p>
</li>
<li>
<p>CVE-2026-121758</p>
</li>
<li>
<p>CVE-2026-126765</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-136270</p>
</li>
<li>
<p>GHSA-q7gw-24fr-5p69</p>
</li>
<li>
<p>GO-2026-6975</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25040074</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-20)1.9.20

**November 17, 2026**

MuleSoft announces the release of Omni Gateway 1.9.20.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Gateway no longer drops non-standard ports from the <code>Host</code> header sent to upstream services.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22512224</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Health Check policy now reports violations as blocked requests, so they’re counted as policy violations and trigger the configured alerts.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24513215</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The OpenID Connect OAuth 2.0 Token Enforcement and OAuth 2.0 Token Introspection policies no longer return a <code>500</code> error when the introspection server responds with a <code>400</code> error. They now return a <code>401</code> error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24279775</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway no longer rejects valid requests when an API specification (OAS) uses a decimal <code>multipleOf</code> constraint, such as 0.01, 0.001, or 0.1.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24696857</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-35189</p>
</li>
<li>
<p>CVE-2026-54872</p>
</li>
<li>
<p>CVE-2026-75805</p>
</li>
<li>
<p>CVE-2026-75806</p>
</li>
<li>
<p>CVE-2026-77696</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-78661</p>
</li>
<li>
<p>CVE-2026-84782</p>
</li>
<li>
<p>CVE-2026-97045</p>
</li>
<li>
<p>CVE-2026-97054</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24764986, W-24765178</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-19)1.9.19

**October 23, 2026**

MuleSoft announces the release of Omni Gateway 1.9.19.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Gateway now rejects certificates chaining through known compromised eMudhra intermediate certificates.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24628768</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-42767</p>
</li>
<li>
<p>CVE-2026-54874</p>
</li>
<li>
<p>CVE-2026-63072</p>
</li>
<li>
<p>CVE-2026-63074</p>
</li>
<li>
<p>CVE-2026-63076</p>
</li>
<li>
<p>CVE-2026-75803</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-78659</p>
</li>
<li>
<p>CVE-2026-78660</p>
</li>
<li>
<p>CVE-2026-78663</p>
</li>
<li>
<p>CVE-2026-78669</p>
</li>
<li>
<p>CVE-2026-97032</p>
</li>
<li>
<p>CVE-2026-111943</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24624014</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-18)1.9.18

**October 21, 2026**

MuleSoft announces the release of Omni Gateway 1.9.18.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Path normalization is now disabled by default. To enable it, set <code>FLEX_PATH_NORMALIZATION_ENABLED</code> to <code>true</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24443266</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway now uses <code>/var/tmp</code> for temporary files, avoiding failures in containers with a read-only root filesystem.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24279051</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Helm-generated inbound TLS bindings now apply the correct TLS-context precedence when APIs share a listener.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24511699</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Header Injection policy no longer crashes Omni Gateway when a DataWeave string literal contains Unicode characters outside the Latin-1 range on AMD64 and ARM64 platforms.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24090265</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control-node replicas now retry concurrent revision updates with backoff instead of failing deployments with a precondition error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24580345</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-56857</p>
</li>
<li>
<p>CVE-2026-56866</p>
</li>
<li>
<p>CVE-2026-78667</p>
</li>
<li>
<p>CVE-2026-94439</p>
</li>
<li>
<p>CVE-2026-94440</p>
</li>
<li>
<p>CVE-2026-94448</p>
</li>
<li>
<p>CVE-2026-97030</p>
</li>
<li>
<p>CVE-2026-97031</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24578725</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-17)1.9.17

**September 24, 2026**

MuleSoft announces the release of Omni Gateway 1.9.17.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Updating <code>gateway.configuration</code> through the Omni Gateway Helm chart no longer causes a full pod rollout or removes the active configuration.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23969934</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Configuration caching (control node) reliability is improved, including Redis recovery, deployment status, and configuration synchronization.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22456427</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>FLEX_FLUENTBIT_OUTPUT_STORAGE_TOTAL_LIMIT_SIZE</code> environment variable now limits filesystem buffering for all Fluent Bit outputs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24062935</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Managed Omni Gateway deployments on Runtime Fabric no longer fail when the same image pull secret is supplied by both Gateway Manager and Runtime Fabric.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24195540</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-16)1.9.16

**August 27, 2026**

MuleSoft announces the release of Omni Gateway 1.9.16.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>The Basic Authentication: LDAP policy no longer lets specially crafted usernames to manipulate the underlying LDAP search filter.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23573199</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Resetting Redis shared storage no longer fails with a cross-slot error in cluster-mode deployments (such as AWS ElastiCache).</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23687400</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node no longer discards synchronization state after 14 days to prevent inconsistencies when a gateway reconnects following an extended outage. If you upgrade from an earlier version, see <a href="https://docs.mulesoft.com/gateway/latest/gateway-upgrade#control-node-store-ttl" class="xref page">Configuration Caching (Control Node) Store Expiration After Upgrade</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23692384</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The configuration caching (control-node) temporal inconsistency in the watcher and notifier is now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21764662</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Configuration caching (control node) now works with AWS ElastiCache Serverless. Redis shared storage now uses the non-blocking <code>SCAN</code> command instead of <code>KEYS</code>. If your Redis access policy allows the <code>KEYS</code> command, update it to allow <code>SCAN</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23399906</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node Redis shared storage no longer grows without bound over time from historical configuration-change data.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23748466</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node no longer fails to apply deployment updates when multiple replicas write to the same resource at nearly the same time.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23748463, W-23748465</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Control node no longer delays propagating a configuration update or logs a false inconsistency warning after a transient failure while committing that update.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23754016</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway running in Connected Mode no longer disrupts running pods when its registration credentials are renewed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23820257</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The contract collector now honors the <code>Retry-After</code> header and properly waits between polls when downloading API configurations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23460693</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-33818</p>
</li>
<li>
<p>CVE-2026-39821</p>
</li>
<li>
<p>CVE-2026-41178</p>
</li>
<li>
<p>CVE-2026-46600</p>
</li>
<li>
<p>CVE-2026-56852</p>
</li>
<li>
<p>CVE-2026-56853</p>
</li>
<li>
<p>CVE-2026-56858</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-56859</p>
</li>
<li>
<p>CVE-2026-56860</p>
</li>
<li>
<p>CVE-2026-56862</p>
</li>
<li>
<p>CVE-2026-56864</p>
</li>
<li>
<p>CVE-2026-56865</p>
</li>
<li>
<p>CVE-2026-73500</p>
</li>
<li>
<p>GHSA-hrxh-6v49-42gf</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23559915, W-23735964, W-23862957</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-15)1.9.15

**July 21, 2026**

MuleSoft announces the release of Omni Gateway 1.9.15.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Omni Replicas no longer fail to receive configuration updates in Connected Mode when the hostname changed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23123632</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP retry logic now drains response bodies between retry attempts to prevent connection pool exhaustion.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23252601</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-34182</p>
</li>
<li>
<p>CVE-2026-34180</p>
</li>
<li>
<p>CVE-2026-45445</p>
</li>
<li>
<p>CVE-2026-45447</p>
</li>
<li>
<p>CVE-2026-7383</p>
</li>
<li>
<p>CVE-2026-9076</p>
</li>
<li>
<p>CVE-2026-39822</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-42504</p>
</li>
<li>
<p>CVE-2026-27145</p>
</li>
<li>
<p>CVE-2026-42766</p>
</li>
<li>
<p>CVE-2026-45446</p>
</li>
<li>
<p>CVE-2026-42505</p>
</li>
<li>
<p>CVE-2026-42507</p>
</li>
<li>
<p>CVE-2026-42770</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22698091</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-14)1.9.14

**June 6, 2026**

MuleSoft announces the release of Anypoint Omni Gateway 1.9.14.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>VE-2025-15281</p>
</li>
<li>
<p>CVE-2026-0861</p>
</li>
<li>
<p>CVE-2026-0915</p>
</li>
<li>
<p>CVE-2026-25680</p>
</li>
<li>
<p>CVE-2026-25681</p>
</li>
<li>
<p>CVE-2026-27136</p>
</li>
<li>
<p>CVE-2026-32952</p>
</li>
<li>
<p>CVE-2026-33814</p>
</li>
<li>
<p>CVE-2026-39821</p>
</li>
<li>
<p>CVE-2026-39824</p>
</li>
<li>
<p>CVE-2026-39827</p>
</li>
<li>
<p>CVE-2026-39828</p>
</li>
<li>
<p>CVE-2026-39829</p>
</li>
<li>
<p>CVE-2026-39830</p>
</li>
<li>
<p>CVE-2026-39831</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-39832</p>
</li>
<li>
<p>CVE-2026-39833</p>
</li>
<li>
<p>CVE-2026-39834</p>
</li>
<li>
<p>CVE-2026-39835</p>
</li>
<li>
<p>CVE-2026-4046</p>
</li>
<li>
<p>CVE-2026-42502</p>
</li>
<li>
<p>CVE-2026-42506</p>
</li>
<li>
<p>CVE-2026-42508</p>
</li>
<li>
<p>CVE-2026-4437</p>
</li>
<li>
<p>CVE-2026-4438</p>
</li>
<li>
<p>CVE-2026-46595</p>
</li>
<li>
<p>CVE-2026-46597</p>
</li>
<li>
<p>CVE-2026-46598</p>
</li>
<li>
<p>CVE-2026-4878</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22698091</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-13)1.9.13

**May 20, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.13.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>The <code>flexctl dump</code> error message is now improved when redis is unavailable.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22365034</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These vulnerabilities detected by scanners are now fixed:</p>
</div>
<table class="tableblock frame-none grid-none stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-33811</p>
</li>
<li>
<p>CVE-2026-33814</p>
</li>
<li>
<p>CVE-2026-39820</p>
</li>
<li>
<p>CVE-2026-39836</p>
</li>
<li>
<p>CVE-2026-42499</p>
</li>
<li>
<p>CVE-2026-42501</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>CVE-2026-39817</p>
</li>
<li>
<p>CVE-2026-39819</p>
</li>
<li>
<p>CVE-2026-39823</p>
</li>
<li>
<p>CVE-2026-39825</p>
</li>
<li>
<p>CVE-2026-39826</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22478633, W-22478649, W-22478660, W-22478666, W-22478702, W-22509993, W-22509992</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-12)1.9.12

**April 24, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.12.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22028896</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-11)1.9.11

**March 31, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.11.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21668427</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-10)1.9.10

**March 5, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.10.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21259850</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Trace configuration now supports setting up a trusted CA.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21018187</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The JSON Threat Protection policy no longer rejects numeric exponential notation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21186984</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Schema Validation policy now validates the raw URL-encoded raw value instead of the URL-decoded value.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20531156</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway no longer loses metric data when A2A and MCP policies are applied.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21016899</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-9)1.9.9

**January 7, 2026**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.9.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20365927</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>If an error occurs when the JWT Validation policy calls the JWKS server, the time between retry requests now doubles with each request.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19647107</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway now correctly sends logging information to Anypoint Platform.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20365743</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-8)1.9.8

**November 13, 2025**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.8.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Flex Gateway running in Connected Mode now retries when requests to Anypoint Platform fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20037629</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20125828</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-7)1.9.7

**October 17, 2025**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.7.

### What’s New

- For the Rate Limiting and SLA-Based Rate Limiting policies, if distributed rate limiting is enabled, the policy resizes time windows under 10 seconds linearly. For example, if you configure a max of 10 requests per 5 seconds, the policy resizes that window to a max of 20 requests per 10 seconds.
    
    See [Rate Limiting: SLA-Based Policy](https://docs.mulesoft.com/gateway/latest/policies-included-rate-limiting-sla) and [Rate Limiting Policy](https://docs.mulesoft.com/gateway/latest/policies-included-rate-limiting).

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Flex Gateway registration calls from Docker no longer fail for Hyperforce deployments.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19444135</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19787132, W-19971092</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Connected Mode deployment process is now improved.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19861373</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-6)1.9.6

**August 26, 2025**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.6.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>OAS Schemas are now correctly present in the local configuration cache.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18833198</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Envoy agent now properly restarts child processes that end with a core dump or kill signal.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19327530</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The readiness probe no longer fails when the OAuth Token Introspection policy has <code>skip_client_id_validation</code> enabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19118057</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The readiness probe no longer fails when the OpenID Connect OAuth 2.0 Token Enforcement policy has <code>skip_client_id_validation</code> enabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19304854</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19095531, W-19308177</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flex Gateway now validates that there are no collisions when an API base path uses regex expressions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19149269</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-5)1.9.5

**July 2, 2025**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.5.

### What’s New

- Fluent Bit is now updated to version 3.2.10.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Flex Gateway no longer ignores the <code>json_date_format</code> Fluent-Bit option.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18465012</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Vulnerabilities detected by scanners are now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18820570</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Credential Injection OAuth 2.0 policy no longer fails if the <code>expires_in</code> attribute is a string.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18779819</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Schema Validation policy now recognizes encoded query params correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18883397</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-4)1.9.4

**June 4, 2025**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.4.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>Deploying Flex Gateway with IPv6 disabled no longer causes an error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18671361</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-3)1.9.3

**May 28, 2025**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.3.

### What’s New

Flex Gateway now supports the Model Context Protocol (MCP) and the Agent2Agent (A2A) Protocol, enabling you to secure, manage, and govern agent interactions:

- You can Publish Flex Gateway MCP and A2A Server instances.
    
    See [Publishing Omni Gateway Agent and Tool instances](https://docs.mulesoft.com/gateway/latest/agent-publish-apis).
- Flex Gateway now includes MCP and A2A policies. Using these new policies, you can:
    
    - Protect agent interactions: Require that agents are invoked with appropriate authentication and authorization.
    - Enhance agent requests: Modify incoming prompts with additional context to improve server agent execution.
    - Provide centralized oversight: Enable frictionless agent visibility, logging, and insights for debugging and optimization.
    - Secure connections: Restrict MCP endpoint access to authorized agents only.
    - Simplify governance: Provide centralized visibility and control over all interactions.
- Flex Gateway now includes these policies:
    
    A2A Policies:
    
    - **A2A Schema Validation**: Verify requests conform to the A2A schema.  
        See [A2A Schema Validation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-a2a-schema-validation).
    - **A2A Agent Card**: Proxy the agent through Flex Gateway by rewriting the agent card.  
        See [A2A Agent Card Policy](https://docs.mulesoft.com/gateway/latest/policies-included-a2a-agent-card)
    - **A2A PII Detector**: Detect sensitive information in messages sent to and from agents.  
        See [A2A Personally Identifiable Information (PII) Detector Policy](https://docs.mulesoft.com/gateway/latest/policies-included-a2a-pii-detector).
    - **A2A Prompt Decorator**: Modify prompt behavior by injecting custom prompts into requests.  
        See [A2A Prompt Decorator Policy](https://docs.mulesoft.com/gateway/latest/policies-included-a2a-prompt-decorator).
    - **Server-Sent Events (SSE) Content Logging**: Log content sent by agents for audit and compliance needs.  
        See [SSE Logging Policy](https://docs.mulesoft.com/gateway/latest/policies-included-sse-logging).
    
    MCP Policies:
    
    - **MCP Schema Validation**: Verify requests conform to the MCP schema.  
        See [MCP Schema Validation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-mcp-schema-validation).
    - **MCP Support**: Enable MCP support and enable Server-Sent Events (SSE).  
        See [MCP Support Policy](https://docs.mulesoft.com/gateway/latest/policies-included-mcp-support).
    - **MCP Attribute-Based Access Control**: Allows you to control access to tools, resources, and prompts, based on Cedar expressions.  
        See [MCP Attribute-Based Access Control Policy](https://docs.mulesoft.com/gateway/latest/policies-included-mcp-attribute-access-control).

To learn more, see:

- [Securing Agent Interactions with Omni Gateway](https://docs.mulesoft.com/gateway/latest/agent-secure).
- [API Manager 2.x Release Notes](https://docs.mulesoft.com/release-notes/api-manager/api-manager-release-notes).

## [](#1-9-2)1.9.2

**May 12, 2025**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.2.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>The Flex Gateway 1.9.1 TLS context configuration deployment regression is now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18483362</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-1)1.9.1

**May 8, 2025**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.1.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>The <code>onDelete</code> event no longer causes a panic.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18368903</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Flex Gateway 1.9.0 ForwardProxy regression is now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18202000</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>expires_in</code> attribute in the OAuth credential injection policy is now correctly spelled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18201673</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Redis keys no longer collide if multiple Flex Gateways use the same Redis server.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18004157</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Redeploying one API instance after updating a TLS Context now updates the context for APIs that share the TLS context.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17737710</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-9-0)1.9.0

**March 18, 2025**

MuleSoft announces the release of Anypoint Flex Gateway 1.9.0.

### What’s New

- Managed Flex Gateway on CloudHub 2.0
    
    Flex Gateway now includes Managed Flex Gateway, a fully hosted version of Flex Gateway on CloudHub 2.0. Managed Flex Gateway provides high availability, autoscaling, less operational overhead, and regular automatic patches and upgrades.
    
    **Note:** To use Managed Flex Gateway, ensure the business group you want to deploy your gateway to has Managed Flex Gateway Resources.
    
    See [Deploy a Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/gateway-managed-set-up).
- Flex Gateway Version Lifecycle
    
    MuleSoft introduces two new release channels, Edge and Long-term Support (LTS). Both release channels are available in all deployment models: Managed Flex Gateway, Self-Managed Flex Gateway Connected Mode, and Self-Managed Flex Gateway Local Mode. Edge releases will be available three times per year, and LTS releases will be available once a year.
    
    See [Omni Gateway Version Lifecycle](https://docs.mulesoft.com/gateway/latest/gateway-version-lifecycle).
- Outbound Policy Support
    
    Outbound policies are policies applied to specific upstreams. To find the new outbound policies, see [Outbound Policies Directory](https://docs.mulesoft.com/gateway/latest/policies-outbound-directory).
    
    To apply outbound policies with UI, see [Applying Policies for Managed Omni Gateways and Connected Mode](https://docs.mulesoft.com/gateway/latest/gateway-secure-conn). To apply a policy to a service in Local Mode, see [Secure an API with an Automated Resource-Level Policy](https://docs.mulesoft.com/gateway/latest/local-secure-api-with-auto-policy).
- Flex Local Configuration Cache
    
    Flex Gateway running in Connected mode can now cache its gateway configuration in shared storage for faster replica initiation, reduced startup times, and accelerated autoscaling.
    
    See [Configuring Omni Gateway Configuration Caching in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-replica-caching).
- Flex Scalability
    
    Flex Gateway now supports up to 1,000 APIs per gateway.
- API Timeouts
    
    Flex Gateway now provides the Stream Idle timeout, Response timeout, and Upstream Idle timeout. You can apply the timeouts to the gateway or individual APIs and upstreams as policies. To learn more, see:
    
    - [Deploy a Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/gateway-managed-set-up)
    - [Configuring Timeouts in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-timeout)
    - [Configuring Timeouts in Local Mode](https://docs.mulesoft.com/gateway/latest/local-timeout)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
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
<p>When deployed to a Virtual Machine (VM), a Self-Managed Flex Gateway no longer fails to restart after an abrupt stop of the VM.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17640917</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

The [Flex Gateway is unable to send logs when a forward proxy is enabled known issue](https://help.salesforce.com/s/issue?language=en_US&id=a02Ka00000eNiqlIAC) was introduced in Flex Gateway 1.9.0.

For more information, see [Salesforce Known Issues](https://help.salesforce.com/s/issues?language=en_US) and set the category to **Mulesoft Flex Gateway**.

## [](#see-also)See Also

- [Troubleshooting Omni Gateway](https://docs.mulesoft.com/gateway/latest/troubleshoot)
- [Known Issues](https://help.salesforce.com/s/issues)