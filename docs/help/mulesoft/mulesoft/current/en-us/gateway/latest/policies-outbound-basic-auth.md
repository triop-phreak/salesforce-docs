---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b0fe8cdbe6d37faa5b3e8b78eb8661d4bb449a4c6fc025c40b942998c7370ac7
title: Credential Injection Basic Authentication Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-outbound-basic-auth.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-outbound-basic-auth
source_site: docs.mulesoft.com
content_type: documentation
content_hash: baabc7ca4de4846707420d6ee6e07e74cb610a1208190b09c0fedc1adb1daf4f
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
keywords: basic authentication, api gateway, flex gateway, gateway, policy
---

# Credential Injection Basic Authentication Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>Credential Injection Basic Authentication</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Injects a basic authorization header into outgoing requests</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>Security</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.9.0</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/outbound-basic-auth-release-notes">Credential Injection Basic Authentication</a></p></td></tr><tr><td><p><strong>Returned Status Codes</strong></p></td><td><p>No return codes exist for this policy. Error codes are returned from the upstream service.</p></td></tr></tbody></table>

## Summary

The Credential Injection Basic Authentication policy injects an `Authorization` header containing a
username and password into outbound requests. The policy ensures that requests sent from Omni
Gateway to an upstream service include the correct authentication headers. The Authorization header
format is `Authorization: Basic <username:password>`.

The policy follows [Basic HTTP authentication standards](https://tools.ietf.org/html/rfc7617).

When an error occurs, the policy returns a `WWW-Authenticate` HTTP header field.

## Configure Policy Parameters

### Omni Gateway Local Mode

When you apply the policy via declarative configuration files, Refer to the following policy
definition and table of parameters:

\- policyRef: name: credential-injection-basic-auth-flex config: username: <string> // OPTIONAL
password: <string> // OPTIONAL overwrite: <boolean> // OPTIONAL customHeader: <string> // OPTIONAL

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>username</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>The username for the basic authentication credentials.</p></div></div></td></tr><tr><td><div><div><p><code>password</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>The password for the basic authentication credentials.</p></div></div></td></tr><tr><td><div><div><p><code>overwrite</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div><div><p>When enabled, if the <code>Authorization</code> header is present, the policy overwrites it with the configured credentials.</p></div></div></td></tr><tr><td><div><div><p><code>customHeader</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>N/A</p></div></div></td><td><div><div><p>When configured, a custom header is injected instead of the <code>Authorization</code> header. If <strong>Overwrite header</strong> is enabled, the policy overwrites the custom header if present instead of the <code>Authorization</code> header.</p></div></div></td></tr></tbody></table>

#### Resource Configuration Example

\- policyRef: name: http-basic-authentication-flex config: username: chris password: admin

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Description</th><th>Required?</th></tr></thead><tbody><tr><td><p>Username</p></td><td><p>The username for the basic authentication credentials.</p></td><td><p>Optional</p></td></tr><tr><td><p>Password</p></td><td><p>The password for the basic authentication credentials.</p></td><td><p>Optional</p></td></tr><tr><td><p>Overwrite header</p></td><td><p>When enabled, if the <code>Authorization</code> header is present, the policy overwrites it with the configured credentials.</p></td><td><p>Optional</p></td></tr><tr><td><p>Custom Header</p></td><td><p>When configured, a custom header is injected instead of the <code>Authorization</code> header. If <strong>Overwrite header</strong> is enabled, the policy overwrites the custom header if present instead of the <code>Authorization</code> header.</p></td><td><p>Optional</p></td></tr></tbody></table>
