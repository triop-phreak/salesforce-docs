---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4f2a86c4b9230aade344cc72c24ed00dfe78aca414b19152a6f07b221eb855d9
title: JWT Validation
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/gateway/policies/jwt-validation-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/gateway/policies/jwt-validation-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cce12bbe18c254a5a9cfbf31aab6c8653186ddf308e59f0f3ec44aca2f4a3a0d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# JWT Validation

The JWT Validation policy validates a JWT.

For configuration details, see [JWT Validation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-jwt-validation).

## [](#september-2-2026)September 2, 2026

### What’s New

- You can now enable OAuth 2.0 Protected Resource Metadata ([RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728)) in the JWT Validation policy. When enabled, the policy serves a protected resource metadata document at `{API_Path}/.well-known/oauth-protected-resource` and includes a `resource_metadata` hint in `401` responses, so that clients can discover the authorization server that protects the API. Enable this feature with the new `enableProtectedResourceMetadata` parameter and specify the authorization server to advertise with the new `protectedResourceMetadataAuthorizationServerUrl` parameter. For configuration details, see [JWT Validation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-jwt-validation).
- JWT Validation policy implementation version 1.5.1 is now supported by Omni Gateway.
- JWT Validation policy definition version 0.12.0 is now supported by Omni Gateway.