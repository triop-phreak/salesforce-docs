---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b3265a613d5b8699f413f6cb746953e602cc0ec8752944aaaf5d7c82681860e
title: Choose a Secure OAuth Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/secure-coding/guides/secure-coding/secure-coding-choose-secure-oauth-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-choose-secure-oauth-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01a86be446e22cd239dbde6120465c84ba3ff127283fa847325a56acae5f2754
products:
  - Security
---

# Choose a Secure OAuth Flow

Your OAuth flow determines how well you protect customer data and keep your application secure. Choose the flow that matches the identity and access model your integration needs.

**note:** Avoid using insecure flows in AgentExchange apps.

-   **User-agent and hybrid user-agent flows**: These flows expose tokens to the browser in the URL fragment. Don't use these flows. They retire in Winter '27.
-   **Username-password flow**: This flow requires your app to handle raw user credentials. Don't use this flow. It retires in Winter '27.
-   **Hybrid web server flow**: Because session IDs are returned directly within the token response, this flow is insecure and isn't allowed.

## Authorization Code Flow and JWT Bearer Flow

This table compares the access models, security controls, and implementation complexity of the approved OAuth flows.

| Consideration | JWT Bearer Flow | Authorization Code Flow |
| --- | --- | --- |
| Primary use case | Service-to-service authentication using a pre-authorized Salesforce integration identity. | Client-to-server access with user delegation. A client app gets authorization from users to access Salesforce resources on their behalf. |
| Multi-user delegated access | Not intended for multi-user access. | Designed specifically for multi-user access. Access is established in the context of each individual user. |
| Identity mismatch | Re-authorizing multiple users with varying privileges creates impersonation risks. If compromised, the JWT mechanism allows the app to act as a higher-privileged user rather than the user who initiated the app. | User authorization is established through the authorization process and tied directly to individual user access. |
| Token lifecycle and security controls | Doesn't use authorization codes or refresh tokens. Proof Key for Code Exchange (PKCE), refresh token rotation (RTR), refresh token idle timeout, and refresh token IP allowlists don't apply. However, you must activate and lock the controls, and configure a placeholder callback URL. | Uses authorization codes and refresh tokens, allowing you to apply PKCE, RTR, refresh token idle timeout, and refresh token IP allowlists. |
| Implementation complexity | Requires no interactive authorization or refresh token lifecycle management. | More complex. You must manage user authorization and the token lifecycle. |

## Client Credentials Flow and JWT Bearer Flow

For service-to-service integrations, the JWT bearer flow offers stronger credential management than the client credentials flow. It uses asymmetric keys and supports key rotation.

| Feature | Client Credentials Flow | JWT Bearer Flow |
| --- | --- | --- |
| Credential sharing | Higher risk. You must securely provision the client secret to the integrating app. | Lower risk. Salesforce gets the public certificate, and the private key stays with the integrating app. |
| Credential to store securely | Client secret | Private key |
| Token lifespan | Set by the authorization server's configuration and token policy. | Typically short-lived. The JWT assertion is used only to get an access token. |
| Impact of compromise | Potentially significant. An attacker with the client secret can authenticate as the client until you revoke or rotate it. | Minimal if you manage the private key properly. The public certificate can't sign JWT assertions. |

To protect the private key and prevent unnecessary sharing, store it in a secrets manager, such as AWS Secrets Manager.
