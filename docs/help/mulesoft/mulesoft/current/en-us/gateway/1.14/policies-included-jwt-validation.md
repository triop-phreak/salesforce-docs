---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8a88543b92fabb9c81cb05dd085e2d16cb5d68d5317af794c068dc07ecb19ba9
title: JWT Validation Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.14/policies-included-jwt-validation.md
canonical_url: https://docs.mulesoft.com/gateway/1.14/policies-included-jwt-validation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 72319e220ba72f3f96d225fb650a6d53dec4ddf298e41d079ce09529694a00c2
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.14"
latest: false
---
# JWT Validation Policy

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>Policy name</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JWT Validation</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>Summary</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Validates a JWT</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>Category</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Security</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>First Omni Gateway version available</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1.0.0</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>Release Notes</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/jwt-validation-release-notes" class="xref page">JWT Validation</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-right valign-middle" rowspan="4"><p class="tableblock"><strong>Returned Status Codes</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>400 - Token was not provided in the request.</p>
</div>
<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-right valign-middle" rowspan="3"><div class="content"><div class="paragraph">
<p>401</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Signature was not validated, or is invalid.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Some of the required claims are not present or their validation failed.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Failed to parse the token.</p>
</div></div></td>
</tr>
</tbody>
</table></div></td>
</tr>
</tbody>
</table>

## [](#summary)Summary

JSON Web Token (JWT) is a URL-secure method of representing claims to be transferred between two parties. The claims in a JWT are encoded as a JSON object that is used as the payload of a JSON Web Signature (JWS), or as a JSON web encryption (JWE) structure in plain text. This enables the claims to be digitally signed and integrity protected with a message authentication code (MAC). Because the token is signed, you can trust the information and its source.

The JWT Validation policy validates the signature of the token and asserts the values of the claims of all incoming requests by using a JWT with JWS format. The policy does not validate JWT that uses JWE.

## [](#payload-handling)Payload Handling

The JWT Validation policy processes only requests. Responses pass through unchanged.

The policy buffers the full request body only when any of the following expressions can’t be resolved from headers, attributes, or authentication data at runtime (for example, when the branch that’s taken references `payload`):

- The **Token Expression** (`jwtExpression`), when **JWT Origin** is **Custom Expression**.
- The **Client ID Expression** (`clientIdExpression`), when **Skip Client ID Validation** is disabled.
- The **JWT Context Key Expression** (`customKeyExpression`), when **JWT Key Origin** is **Context**.
- A custom claim expression, when **Validate Custom Claim** is enabled.

The policy doesn’t buffer the body when **JWT Origin** is **HTTP Bearer Authentication Header** and no other expression needs the payload to resolve.

Buffered payloads count toward the Omni Gateway payload limit, which is 1 MB by default. To change the limit on a self-managed Omni Gateway, set the `FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES` environment variable. In Connected Mode, you can also set **Global connection buffer limit** in Runtime Manager. For more information, see [Configure Global and Routing Settings in Runtime Manager](https://docs.mulesoft.com/gateway/1.14/conn-env-variables#runtime-manager-global-routing). For more information about the limit, see [Omni Gateway Limits and Performance Metrics](https://docs.mulesoft.com/gateway/1.14/review-prerequisites#limits).

To avoid buffering, read the token, client ID, and claim values from headers or from the JWT claims instead of the payload.

## [](#agent-network-version)Use the Policy in Agent Network

Agent Network uses Omni Gateway. The latest policy definition version of the JWT Validation policy for Omni Gateway is `0.12.0`. Policy definition versions that start with `1` are for Mule Gateway and cause an error.

## [](#configuring-policy-parameters)Configuring Policy Parameters

### [](#local-mode)Omni Gateway Local Mode

When you apply the policy via declarative configuration files, Refer to the following policy definition and table of parameters:

\- policyRef:
    name: jwt-validation-flex
  config:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Parameter</th>
<th class="tableblock halign-left valign-top">Required or Optional</th>
<th class="tableblock halign-left valign-top">Default Value</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>signingMethod</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>rsa</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String containing the key signing method. Supported values: <code>rsa</code>, <code>hmac</code>, <code>es</code>, <code>none</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>signingKeyLength</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>256</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number indicating key length. Supported values are 256, 384, 512. For ES method, Omni Gateway supports 256 and 384 key lengths.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>textKey</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>your-(256|384|512)-bit-secret/your-public-pem-certificate</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>jwtOrigin</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>httpBearerAuthenticationHeader</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>jwtKeyOrigin</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>text</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Origin of the key that validates the token signature. Supported values: <code>text</code>, <code>jwks</code>, <code>customExpression</code>. The <code>jwks</code> and <code>customExpression</code> values are supported only when <code>signingMethod</code> is <code>rsa</code> or <code>es</code>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>customKeyExpression</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[authentication.properties['key_to_your_public_pem_certificate']]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave expression that gets the key from the request context. Used when <code>jwtKeyOrigin</code> is <code>customExpression</code>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>jwksUrl</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code><a href="http://your-jwks-service.example:80/base/path" class="bare">http://your-jwks-service.example:80/base/path</a></code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JWKS server URLs that contain the public keys for the signature validation. Configure multiple JWKS servers with a comma-separated list of the URLs.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>jwksServiceTimeToLive</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>60</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Amount of time, in minutes, during which the policy considers the JWKS valid.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>jwksServiceConnectionTimeout</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>10000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Maximum time, in milliseconds, to wait for a response from each JWKS service when authenticating the access token validation endpoint.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>validateAudClaim</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>mandatoryAudClaim</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>mandatoryNbfClaim</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>mandatoryExpClaim</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>supportedAudiences</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Empty string</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>validateCustomClaim</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>mandatoryCustomClaims</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Empty array</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>nonMandatoryCustomClaims</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Empty array</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>jwtExpression</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[attributes.headers['jwt']]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>skipClientIdValidation</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Required</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This parameter must be set to <code>true</code> in Local Mode.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>clientIdExpression</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[vars.claimSet.client_id]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>enableProtectedResourceMetadata</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>false</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Serves the OAuth 2.0 Protected Resource Metadata document at <code>{API_Path}/.well-known/oauth-protected-resource</code> and includes a <code>resource_metadata</code> hint in <code>401</code> responses, per <a href="https://datatracker.ietf.org/doc/html/rfc9728" target="_blank" rel="noopener">RFC 9728</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>protectedResourceMetadataAuthorizationServerUrl</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Optional</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Empty string</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The authorization server base URL to advertise in the protected resource metadata, for example, <code><a href="https://auth.example.com/realms/myrealm" class="bare">https://auth.example.com/realms/myrealm</a></code>. This parameter is required when <code>enableProtectedResourceMetadata</code> is <code>true</code> and must be a valid URL. The JWT Validation policy has no issuer to derive this URL from, so you must set it explicitly.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#connected-mode)Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Element</th>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Example</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWT Origin</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Specifies from where in the request the JWT will be extracted:
* HTTP Bearer Authentication Header
* Custom Expression</p>
<p class="tableblock">If you set this field to <code>HTTP Bearer Authentication Header</code>, the JWT is expected as Bearer.<br>
If you set this field to <code>Custom Expression</code>, provide a DataWeave expression that returns the token.</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Token Expression</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">If you set the JWT Origin to <code>Custom Expression</code>, type the DataWeave expression returning the JWT here.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[attributes.headers['jwt']]</code><br>
This expression searches the JWT in the header named <code>jwt</code>.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWT Signing Method</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Specify the signing method expected in the incoming JWT. The policy rejects the token if the JWT has a different signing method.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RSA, HMAC, ES, None</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWT Signing Key Length</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Specify the length of the key (in the case of the HMAC algorithm) or the algorithm (in the case of RSA) used for the signing method.<br>
Ignore this field if you selected <strong>none</strong> as JWT Signing Method.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">256, 384, 512. For ES method, Omni Gateway only supports 256 and 384 key lengths.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWT Key Origin</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Specifies where to obtain the key for the Signature validation.<br>
You can provide the key in the policy by selecting the <strong>Text</strong> option, by obtaining it from a <strong>JWKS</strong>, or by obtaining it from the request context with the <strong>Context</strong> option.<br>
Ignore this field if you selected <strong>none</strong> as JWT Signing Method.</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWT Key</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This field appears if you selected <strong>Text</strong> as JWT Key Origin.<br>
Use this field to  provide the key used to check the signature of the token.<br>
Ignore this field if you selected <strong>none</strong> as JWT Signing Method.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enter a 32, 48, or 64 character string shared secret for HMAC, a 32 character string shared secret for ES, or the PEM Public Key without the header and footer for RSA.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWT Context Key Expression</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This field appears if you selected <strong>Context</strong> as JWT Key Origin.<br>
A DataWeave expression that gets the key from the context of the request.<br>
Ignore this field if you selected <strong>none</strong> as JWT Signing Method.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[authentication.properties['key_to_your_public_pem_certificate']]</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWKS URL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This field appears if you selected the <strong>JWKS</strong> method as JWT Key Origin.<br>
Ignore this field if you selected <strong>none</strong> as JWT Signing Method.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWKS server URLs that contain the public keys for the signature validation. Configure multiple JWKS servers with a comma-separated list of the URLs.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWKS Caching Time To Live</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amount of time, in minutes, that the JWKS is valid. When the JWKS expires, the policy retrieves the JWKS from each JWKS server again. The default value is 60 minutes.<br>
Ignore this field if you selected <strong>none</strong> as JWT Signing Method.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">This field input is the amount of time, in minutes, during which the policy considers the JWKS valid.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JWKS Service connection timeout (milliseconds)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Maximum time, in milliseconds, to wait for a response from each JWKS service when authenticating the access token validation endpoint.<br>
The default value is 10 seconds.</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Skip Client ID Validation</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">If you check this field, the policy does not verify that the client ID extracted from the JWT matches a valid client application of the API.</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Client ID Expression</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">If Skip Client Id Validation is not set, the client ID needs to be extracted from the token.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">By default, the value will be extracted using the expression <code>#[vars.claimSet.client_id]</code> as specified in the <a href="https://tools.ietf.org/html/draft-ietf-oauth-token-exchange-16#section-4.3" target="_blank" rel="noopener">Oauth 2.0 token exchange draft</a>.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Validate Audience Claim</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates that the policy should check for the validity of the audience claim. You can set this "Mandatory" if you select <strong>Audience Claim Mandatory</strong>.</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Validate Expiration Claim</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates that the policy should check for the validity of the expiration claim. You can set this claim as "Mandatory" by selecting <strong>Expiration Claim Mandatory</strong>.</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Validate Not Before Claim</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Indicates that the policy should check for the validity of the Not Before claim. You can set this claim as "Mandatory" by selecting <strong>Not Before Claim Mandatory</strong></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Validate Custom Claim</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enables the usage of custom validations in the policy. The JWT will be valid only if all DataWeave expressions are fulfilled.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Each custom claim validation has a <strong>Key</strong> and a <strong>Value</strong>:</p>
<p class="tableblock">* <strong>Key</strong>: The literal name of the claim, for example <code>scp</code>. The key isn’t a DataWeave expression.
* <strong>Value</strong>: Either a literal string or a DataWeave expression <code><mark>[…​]</mark></code>. Use a literal string only for scalar claims. For array and object claims, you must use a DataWeave expression.</p>
<p class="tableblock">The policy provides a <em>claimSet</em> variable that contains all the claims present in the incoming JWT. Use <code>vars.claimSet</code> in DataWeave expressions when you configure custom claim validations. For example:</p>
<p class="tableblock">* Key: <code>role</code>, Value: <code>admin</code>
* Key: <code>scp</code>, Value: <code>[vars.claimSet.scp contains "myscope"]</code>
+
All DataWeave expressions must return a boolean value or they always fail</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enable Protected Resource Metadata</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">If you check this field, the policy serves the OAuth 2.0 Protected Resource Metadata document at <code>{API_Path}/.well-known/oauth-protected-resource</code> and includes a <code>resource_metadata</code> hint in <code>401</code> responses, per <a href="https://datatracker.ietf.org/doc/html/rfc9728" target="_blank" rel="noopener">RFC 9728</a>.</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Protected Resource Metadata Authorization Server URL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The authorization server base URL to advertise in the protected resource metadata. This field is required when <strong>Enable Protected Resource Metadata</strong> is checked and must be a valid URL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code><a href="https://auth.example.com/realms/myrealm" class="bare">https://auth.example.com/realms/myrealm</a></code></p></td>
</tr>
</tbody>
</table>

## [](#how-this-policy-works)How This Policy Works

The policy validates claims and signatures differently, as explained in this section.

### [](#validating-signatures)Validating Signatures

The policy validates the signature of the JWT based on the values specified in the policy configuration. If the algorithm specified in the policy configuration does not match with the token, or if the signature of the token is invalid, all JWTs are rejected by the policy. If no algorithm is specified, the policy matches every signed and unsigned token.

The algorithms that support signature verification are:

- **Symmetric algorithms** - HMAC using SHA-256, SHA-384, and SHA-512.
- **Asymmetric algorithms** - ES and RSA using SHA-256, SHA-384, and SHA-512.
- **None** - No signature validation.

For more information about the algorithms in a JWS structure, refer to the [JWA RFC standard](https://tools.ietf.org/html/rfc7518#section-3.1).

### [](#validating-claims)Validating Claims

Claim validations enable you to choose the conditions under which a token received in the policy is rejected. The following registered claim validations are provided by default:

- **aud**: The Audience validation specifies that a token must be rejected if it does not contain at least one of the values defined.
- **exp**: The Expiration validation specifies that a token must be rejected if its date is past the validation date.
- **nbf**: The Not before validation specifies that the token must be rejected if the validation time is before the time the token has.

In addition to these _provided claims_, you can also specify other claims to use in your validations. For all claims, _Registered_ or _Custom_, you must provide the following details:

- The name of the claim you want to validate.  
    For example **iss**, for the issuer of the token.
- The value used to test.  
    You can provide a simple literal string if the claim is scalar, or you can provide a DataWeave expression that returns a boolean for more complex comparisons. A DataWeave expression is required for array and object claims, for example `#[vars.claimSet.scp contains "myscope"]` validates that the `scp` claim is present.

You can define each claim validation as mandatory or non-mandatory. If a claim is defined as mandatory and is not present in the incoming JWT, the policy rejects this token. If a claim is defined as non-mandatory and is not present in the incoming JWT, the policy does not reject the token for that specific validation.  
For both cases, if a claim is present, the policy validates the token value. If the validation fails, the JWT will be rejected.

### [](#propagating-claims)Propagating Claims

After the policy parses and validates the JWT, the claims are propagated to downstream policies and flows through the **claims** property in the authentication object.

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Use <code>vars.claimSet</code> only in the custom claim validation expressions that you configure in the policy. Policies that run after this policy can’t access <code>vars.claimSet</code>; they must use <code>authentication.properties.claims</code>.</td></tr></tbody></table>

To access the claim values from a policy that runs after this policy, you can use the following Dataweave 2.0 expression by replacing `<claimName>` with the name of the desired claim to access:

`#[authentication.properties.claims.<claimName>]`

The JWT is also propagated downstream, and you can access it by using the following Dataweave 2.0 expression:

`#[authentication.properties.jwt]`

#### [](#propagating-client-id)Propagating Client ID

If Client ID validation is enabled, the Client ID is propagated as a claim and as a reserved authentication property. Access the property by using the following DataWeave expression:

`#[authentication.clientId]`

### [](#serving-protected-resource-metadata)Serving Protected Resource Metadata

When you enable **Enable Protected Resource Metadata**, the policy implements [RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728) so that clients can discover the authorization server that protects the API. The policy then:

- Serves the metadata document at `{API_Path}/.well-known/oauth-protected-resource`, advertising the authorization server set in **Protected Resource Metadata Authorization Server URL**.
- Adds a `resource_metadata` hint (realm `JWT Validation Realm`) to the `WWW-Authenticate` header of `401` responses.
- Returns `401` instead of `400` when a request omits the `Authorization` header, directing unauthenticated clients to the discovery endpoint.

Because the JWT Validation policy has no issuer to derive the authorization server from, you must set **Protected Resource Metadata Authorization Server URL** to a valid URL when the feature is enabled, for example, `[https://auth.example.com/realms/myrealm](https://auth.example.com/realms/myrealm)`. Otherwise, the policy configuration is rejected.

### [](#retry-mechanism)Retry Mechanism

If you selected JSON Web Key Set (JWKS) as JWT Key Origin, the policy uses a retry mechanism to handle failed JWKS fetches. Every time the cached JWKS expires or is absent and a new request is triggered, a request is sent to each JWKS service. If a request fails, a sequence of asynchronous requests with an exponential backoff delay is sent to the failed JWKS service until a new JWKS is obtained and cached again.

Until the recaching finishes, the expired JWKS is used to process the request, and a `503` error is returned if no request is found. Using an expired JWKS enables you to apply cached values in upcoming requests, even if the previous requests failed.

## [](#obtain-a-policy-compatible-pem-public-key)Obtain a Policy Compatible PEM Public Key

If you have a preexisting RSA key in an unsupported format that you want to use, first covert the key to a PEM public key. The JWT policy uses public RSA key in PEM format.

**Task Prerequisite**

Before you convert your existing key:

1. Obtain the `public.pem` key.
2. Before you paste the key to the policy configuration, remove the **\-----BEGIN PUBLIC KEY-----** header and the **\-----END PUBLIC KEY-----** footer.

The following table provides instructions for how to convert your existing key based on its current format:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Starting Point</th>
<th class="tableblock halign-left valign-top">Procedure</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>No previous certificate</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p>Generate the private RSA key
<code>openssl genrsa -out key.pem 2048</code></p>
</li>
<li>
<p>Extract the public key from the generated private key <strong>key.pem</strong>
<code>openssl rsa -in key.pem -outform PEM -pubout -out public.pem</code></p>
</li>
<li>
<p>The public key will be in the file public.pem</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PEM Certificate</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p>Extract the public key from the PEM certificate <code>openssl x509 -inform pem -in cert.pem -pubkey -noout &gt; public.pem</code></p>
</li>
<li>
<p>The public key will be in the file public.pem</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DER Certificate</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p>Extract the public key from the DER certificate <code>openssl x509 -inform der -in cert.crt -pubkey -noout &gt; public.pem</code></p>
</li>
<li>
<p>The public key will be in the file public.pem</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x5c field from JWKS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p>Copy the first certificate from the chain and decode it <code>echo &lt;certificateString&gt; | base64 -D &gt; cert.crt</code> (replace <code>&lt;certificateString&gt;</code> with the copied value)</p>
</li>
<li>
<p>Extract the public key from the DER certificate <code>openssl x509 -inform der -in cert.crt -pubkey -noout &gt; public.pem</code></p>
</li>
<li>
<p>The public key will be in the file public.pem</p>
</li>
</ol>
</div></div></td>
</tr>
</tbody>
</table>