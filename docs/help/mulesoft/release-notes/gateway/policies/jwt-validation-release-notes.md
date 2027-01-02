---
product: Release Notes
version: master
keywords: release notes, omni gateway, policies, jwt validation
---

# JWT Validation

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The JWT Validation policy validates a JWT.

For configuration details, see
[JWT Validation Policy](../../../gateway/latest/policies-included-jwt-validation).

## September 2, 2026

### What’s New

- You can now enable OAuth 2.0 Protected Resource Metadata
  ([RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728)) in the JWT Validation policy. When
  enabled, the policy serves a protected resource metadata document at
  `{API_Path}/.well-known/oauth-protected-resource` and includes a `resource_metadata` hint in `401`
  responses, so that clients can discover the authorization server that protects the API. Enable
  this feature with the new `enableProtectedResourceMetadata` parameter and specify the
  authorization server to advertise with the new `protectedResourceMetadataAuthorizationServerUrl`
  parameter. For configuration details, see
  [JWT Validation Policy](../../../gateway/latest/policies-included-jwt-validation).

- JWT Validation policy implementation version 1.5.1 is now supported by Omni Gateway.

- JWT Validation policy definition version 0.12.0 is now supported by Omni Gateway.
