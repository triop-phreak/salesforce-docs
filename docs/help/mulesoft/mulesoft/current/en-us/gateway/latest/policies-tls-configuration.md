---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1aa049da09b42d683c265f7557ad11d4a8dff482b785a3ad5f222b6f8af000cb
title: Configuring TLS for Outgoing Policy Requests
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-tls-configuration.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-tls-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 87cefe2bd3e2a2a705f6e49c98423a529aa53818c75f4d66622de4ab53e12d7a
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
keywords: policy, tls, default tls, outbound tls
---

# Configuring TLS for Outgoing Policy Requests

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Some Omni Gateway policies make outgoing requests to HTTP and gRPC services. For example, the
[OAuth 2.0 Token Introspection Policy](https://docs.mulesoft.com/gateway/latest/policies-included-oauth-token-introspection) sends token
validation requests to an OAuth 2.0 service, and the
[External Authorization Policy](https://docs.mulesoft.com/gateway/latest/policies-included-external-authorization) forwards incoming client
requests to an authorization service.

## How TLS Works for Outgoing Policy Requests

Omni Gateway protects outgoing policy requests with the default outbound TLS context:

- If you configure a default outbound TLS context, Omni Gateway uses it for outgoing policy
  requests. The same default outbound TLS context also applies to every HTTPS upstream service that
  doesn’t have its own outbound TLS context.

- If you don’t configure a default outbound TLS context, Omni Gateway uses built-in outbound TLS.
  Built-in outbound TLS validates the server certificate against the operating system CAs, uses the
  default ciphers, and doesn’t present a client certificate.

Configure a default outbound TLS context when the services that your policies call require mTLS, use
certificates signed by a private CA, or require specific TLS versions or ciphers.

## Configure a Default Outbound TLS Context

- Managed Omni Gateway:
  [Configure Default TLS Contexts in Runtime Manager](https://docs.mulesoft.com/gateway/latest/managed-tls-config#default-tls)

- Self-Managed Omni Gateway in Connected Mode:
  [Configure Default TLS Contexts in Runtime Manager](https://docs.mulesoft.com/gateway/latest/conn-tls-config#default-tls) or
  [Configure Default TLS Contexts with a Configuration Resource](https://docs.mulesoft.com/gateway/latest/conn-tls-config#default-tls-config-file)

- Self-Managed Omni Gateway in Local Mode:
  [Configure Default TLS Contexts with a Configuration Resource](https://docs.mulesoft.com/gateway/latest/local-tls-config#default-tls)

## Deprecated `outboundPolicyCalls` Parameter

In earlier versions, you configured TLS for outgoing policy requests with the
`defaultTLS.outboundPolicyCalls` parameter of the `Configuration` resource. This parameter is
deprecated. Use `defaultTLS.outbound` instead, which accepts the same parameters and applies to both
outgoing policy requests and upstream services.

- If you configure only `outboundPolicyCalls`, Omni Gateway applies it to outgoing policy requests
  only and logs a deprecation warning.

- If you configure both `outboundPolicyCalls` and `outbound`, Omni Gateway ignores
  `outboundPolicyCalls` and logs a warning.

## See Also

- [Configuring TLS Context for Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/managed-tls-config)

- [Configuring TLS Context for Omni Gateway in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-tls-config)

- [Configuring TLS Context for Omni Gateway in Local Mode](https://docs.mulesoft.com/gateway/latest/local-tls-config)
