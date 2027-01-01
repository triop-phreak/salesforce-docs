---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 086fa7a39434491d023af8841a075dfe547feaf9fa34b9fc12908a1d7ad0051b
title: "Security: Issue JSON Web Token (JWT)-based Access Tokens for Named Users Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_security_issue_json_web_token_jwt_based_access_tokens_for_named_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_security_issue_json_web_token_jwt_based_access_tokens_for_named_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2344131ebf8ceabc2dc82859bdd36e2f2e34e6d2ac9bf8b642ca457d37333844
description: This security setting transitions the Salesforce authorization server from issuing opaque, reference-based access tokens to issuing self-contained, cryptographically signed JSON Web Tokens.
products:
  - Security
release: "264"
---
# Security: Issue JSON Web Token (JWT)-based Access Tokens for Named Users Control

This security setting transitions the Salesforce authorization server from issuing opaque, reference-based access tokens to issuing self-contained, cryptographically signed JSON Web Tokens.

## Control Name

External Client Apps: Security: Issue JSON Web Token (JWT)-based access tokens for named users

## Recommended Configuration

Issue JSON Web Token (JWT)-based access tokens for named users.

## Control Overview

This security setting transitions the Salesforce authorization server from issuing opaque, reference-based access tokens to issuing self-contained, cryptographically signed JSON Web Tokens that include user identity and permission claims.

## Security Risk If Not Configured

When this is not enabled, external systems must perform a stateful callout to the Salesforce introspection endpoint for every request to verify token validity, which increases latency and creates a dependency on real-time availability for authorization.

## Threat Scenarios

An external resource server cannot independently verify the integrity or scope of a legacy opaque token during a network partition, leading to either a total service outage or the potential processing of unauthorized requests if fail-open logic is incorrectly implemented.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Relying on opaque tokens in highly distributed architectures results in increased processing overhead and limits the ability of external microservices to perform fine-grained, localized authorization checks based on standard JWT claims.

## Higher Risk When

The risk is higher in high-volume, multi-cloud environments where the latency of constant back-channel introspection calls can degrade application performance and expose the authorization server to denial-of-service conditions.

## Low Risk When

The scenario is lower risk for simple, monolithic integrations where the resource server and the authorization server reside within the same trusted network and the overhead of token introspection is negligible.

## Business and Integration Considerations

Enabling JWT-based tokens improves compatibility with modern API gateways and off-platform services that require standardized, stateless tokens, but it requires these systems to manage public keys for signature verification.

## Recommended Remediation

Go to the OAuth settings of the External Client App and select the checkbox to issue JSON Web Token (JWT)-based access tokens for named users.

## Security Health Review Guidance

Security Health Review identifies the use of JWT-based access tokens as a mandatory standard for modern, interoperable architectures, so that identity and authorization data can be verified statelessly across diverse technology stacks.

#### See Also

- [Configure an External Client App to Issue JWT-Based Access Tokens](https://help.salesforce.com/s/articleView?id=xcloud.jwt_eca_configuration.htm&type=5&language=en_US)