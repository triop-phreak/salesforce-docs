---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 77da2e1e6ad114d4c091e9daed5f6c679dd18474447d692508731c4dfd4c3793
title: Configure Timeouts for Managed Omni Gateway
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.14/managed-timeout.md
canonical_url: https://docs.mulesoft.com/gateway/1.14/managed-timeout
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 58373dff74e9095e712bc68d649ba00285fc897460901ad6a754cad36e6ea43b
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.14"
latest: false
---
---
product: Omni Gateway
version: 1.14
---

# Configure Timeouts for Managed Omni Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Omni Gateway offers these timeouts to improve service quality and reduce computing resource waste:

- **Stream Idle Timeout**  
  The Stream Idle Timeout enables you to set a maximum amount of a time a stream can remain idle
  without receiving any data in either the inbound (client to Omni Gateway) or outbound (Omni
  Gateway to upstream service) direction.

  By default, all Omni Gateway API instances have a stream timeout of 300 seconds.

- **Upstream Idle Timeout**  
  The Upstream Idle Timeout enables you to set a maximum amount of time a stream between Omni
  Gateway and the upstream service can remain idle between requests.

  By default, all Omni Gateway API instances have an upstream idle timeout of 60 seconds.

- **Response Timeout**  
  The Response Timeout enables you to set a maximum amount of a time Omni Gateway waits for a
  response from an upstream service. The timeout time starts at the last request sent by Omni
  Gateway.

  By default, all Omni Gateway API instances have a response timeout of 15 seconds.

You can configure these timeouts for Managed Omni Gateway via:

- Managed Omni Gateway deployment: Set initial timeout values when you create the gateway.

- Runtime Manager runtime configurations: Applies to all API instances in the gateway after the
  gateway is deployed.

- Policy: Applies to one API instance or upstream and provides granular control.

## Configuration Precedence

When you configure a setting in more than one place, Omni Gateway uses the first value that is set,
in this order of precedence:

1.  **Policy**: A policy applied to the API instance.

2.  **Runtime Manager runtime configuration**: Used if no policy value is set.

3.  **Built-in default**: Used if neither of the other values is set. A policy value overrides the
    gateway-level value for the API instance it’s applied to. API instances without the policy use
    the gateway-level value.

## Configure Timeouts During Managed Gateway Deployment

Set timeout values in the deployment flow when you create a Managed Omni Gateway. For the UI steps
and parameter descriptions, see [Deploy a Managed Omni Gateway](https://docs.mulesoft.com/gateway/1.14/gateway-managed-set-up).

## Configure Timeouts in Runtime Manager

1.  In Anypoint Platform, select **Runtime Manager**.

2.  Select **Omni Gateways**.

3.  Select your Omni Gateway.

4.  Open **Runtime Configurations**.

5.  Open **Timeouts**.

6.  Set values for **Stream Idle Timeout**, **Upstream Connection Idle Timeout**, and **Upstream
    Response Timeout**.

7.  Apply the changes.

## Configure Timeouts via Policies

Apply these policies to your API instance or upstream service:

- [Stream Idle Timeout Policy](https://docs.mulesoft.com/gateway/1.14/policies-included-stream-idle-timeout)

- [Upstream Idle Timeout Policy](https://docs.mulesoft.com/gateway/1.14/policies-outbound-upstream-idle-timeout)

- [Response Timeout Policy](https://docs.mulesoft.com/gateway/1.14/policies-included-response-timeout)

## Timeouts for Managed Omni Gateway on Runtime Fabric on OpenShift

On Runtime Fabric on Red Hat OpenShift, the OpenShift route in front of Managed Omni Gateway has its
own timeout. Requests can time out at either layer.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Layer</th><th>Timeout</th><th>Default</th><th>Where to Configure</th><th>Result When Exceeded</th></tr></thead><tbody><tr><td><div><div><p>OpenShift route</p></div></div></td><td><div><div><p>Route timeout</p></div></div></td><td><div><div><p>30 seconds</p></div></div></td><td><div><div><p><code>haproxy.router.openshift.io/timeout</code> annotation on the route</p></div></div></td><td><div><div><p><code>504 Gateway Timeout</code></p></div></div></td></tr><tr><td><div><div><p>Managed Omni Gateway</p></div></div></td><td><div><div><p>Response timeout</p></div></div></td><td><div><div><p>15 seconds</p></div></div></td><td><div><div><p>See <a href="#configure-timeouts-during-managed-gateway-deployment">Configure Timeouts During Managed Gateway Deployment</a></p></div></div></td><td><div><div><p><code>504 Gateway Timeout</code></p></div></div></td></tr><tr><td><div><div><p>Managed Omni Gateway</p></div></div></td><td><div><div><p>Upstream idle timeout</p></div></div></td><td><div><div><p>60 seconds</p></div></div></td><td><div><div><p>See <a href="#configure-timeouts-during-managed-gateway-deployment">Configure Timeouts During Managed Gateway Deployment</a></p></div></div></td><td><div><div><p>Connection reset</p></div></div></td></tr><tr><td><div><div><p>Managed Omni Gateway</p></div></div></td><td><div><div><p>Stream idle timeout</p></div></div></td><td><div><div><p>300 seconds</p></div></div></td><td><div><div><p>See <a href="#configure-timeouts-during-managed-gateway-deployment">Configure Timeouts During Managed Gateway Deployment</a></p></div></div></td><td><div><div><p>Connection reset</p></div></div></td></tr></tbody></table>

If you increase the response timeout above the route timeout, the route returns
`504 Gateway Timeout` before Managed Omni Gateway receives the upstream response. Set the route
timeout higher than the longest Managed Omni Gateway timeout that applies to requests through the
route.

On Runtime Fabric, the agent creates the route from a route template. Add the
`haproxy.router.openshift.io/timeout` annotation to the template, not to the route. See
[Configuring Red Hat OpenShift Routes in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-openshift-routes).
