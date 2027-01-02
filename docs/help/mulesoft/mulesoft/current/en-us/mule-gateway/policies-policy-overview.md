---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4fda78d2a1b8e1b7fa3218c79e804eeaaa2cf4195db462d040cb0756322f0b58
title: Mule Gateway Policies Overview
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-gateway/policies-policy-overview.md
canonical_url: https://docs.mulesoft.com/mule-gateway/policies-policy-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 09f0d4cb6b61209a212f9d56faad24291c2bd1bbd997820fd99a763b72ee61df
description: MuleSoft Documentation Site
products:
  - Mule Gateway
latest: true
---
---
product: Mule Gateway
keywords: policy, custom, ootb, offline
---

# Mule Gateway Policies Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Policies enable you to enforce regulations to help manage security, control traffic, and improve
adaptability of your APIs. For example, a policy can control authentication, access, allotted
consumption, and service level access (SLA).

You can implement these regulations with no modification to the code implementation.

Policies differ based on several different factors, such as category, purpose, version, and
configuration options. Carefully consider these factors before you implement them in your
environment.

Based on Mule runtime engine (Mule), a policy Exchange asset consists of:

- A deployable JAR file that contains the policy business logic.

- A YAML configuration file, in which the policy parameters and metadata are defined.

## Policy Architecture

Policies are implemented through coordinated communication between the following components:

- API Manager

- One or more API gateway runtimes, or Mule runtime engine (Mule)

- One or more API proxies or API applications

Using API Manager, you can configure and apply policies to an API instance. An API version can have
one or more API instances.  
A specific API instance can also be tied to a specific API implementation endpoint, which can then
auto-generate an API proxy application.  
You can deploy an API proxy to a Mule runtime engine.

Each API proxy application receives requests on HTTP or HTTPS URLs specified by the API. The flow
referenced for autodiscovery must use an [HTTP Listener](https://docs.mulesoft.com/http-connector/1.10/http-listener-ref)
component, not other connectors that use HTTP as an underlying transport. Normally requests are
forwarded to the corresponding API implementation, and then the response travels through the API
proxy application back to the requesting client application.

## Policy Injection and Enforcement

When you deploy an API proxy application for a specific API version to Mule, any applied policies in
the platform or offline policies in the runtime are injected into the API proxy. This changes the
behavior of the application. When the proxy application receives a new request, all injected
policies are applied to decide if, and how, the request is forwarded to the API implementation.

In this way, the actual policy enforcement occurs inside the proxy application itself. This
minimizes the cross talk between the API proxy, which is processing the received request, the
Anypoint Platform agent, and online API Manager. The API proxy application does not require any
communication with the Anypoint Platform agent running in the runtime, nor does it require any
communication with API Manager.

However, the Anypoint Platform agent remains connected to API Manager. After policies are
reconfigured or removed from API Manager, those policies are downloaded to any connected API gateway
or Mule runtime engines, which updates each runtime or policies folder. The policy changes are then
again injected into each API proxy application. This allows policies to be dynamically changed
without having to redeploy the API proxy application, and without having to restart the API gateway
or Mule runtime engines.

## Policy Scope

Policies are isolated from the application and other policies. However, there are ways to expose
information from a policy. The authentication information about a policy can be propagated in the
Security Context Principal object.

Some policies, such as the Token Enforcement policy, allow propagation of headers, including the
information related to the token. This token is used by the implementation service or by the API
itself.

## Policy Size

The size of a policy varies based on its dependencies. The first time, Mule polls for policies takes
longer to fetch. However, after policies are retrieved, they are cached on the file system. This
ensures offline availability and also reduces latency.

### Cached Policy Assets Deletion

By default, Mule Gateway never deletes the JAR and YAML policy asset files, not even when the policy
is unapplied in API Manager.

> [!NOTE] Automatically deleting cached policy assets is only supported in Mule runtime versions
> 4.4.x and 4.5.x released after Feb 1, 2024 and Mule runtime versions 4.6.0 and later.

Automatically delete unused cached files when the runtime starts by adding the following entry to
the `wrapper.conf` file:

```conf
anypoint.platform.delete_unused_templates_on_start=true
```

## Policies and SLAs

You can configure the Rate Limiting policy to adhere to a predefined SLA. A service level access
(SLA) tier is a category of user access that you define for an API. The tier definition combined
with an SLA-based policy determines whether the access to the API is granted.

For example, you create tiers of access depending on one of the following SLA tiers applied to the
application:

- A tier that limits requests to three per minute.

  No approval required.

- A tier that limits requests to five per minute.

  Requires API Version owner approval of the application that needs to access the API.

With SLAs, you limit access to only one API resource. Access to other resources is unlimited. When
an application attempts to consume the protected resource, the policy is enforced. The request must
include the expected user name and password. Repeated calls within SLA limits from the application
to the API succeed.

## See Also

- [Policy Categories](https://docs.mulesoft.com/mule-gateway/policies-policy-categories)

- [Policy Types](https://docs.mulesoft.com/mule-gateway/policies-policy-types)
