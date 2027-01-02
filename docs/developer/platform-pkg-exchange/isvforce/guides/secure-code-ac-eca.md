---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08af8706b025734678dded5cb84273de6a129b85f07f41f622c0f0c0fd8227f3
title: Secure Your Connected Apps and External Client Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-ac-eca.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-ac-eca.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c494bd1f9213ba05bb0ca6761cb2fd5a59d67f968eb01902cfe237955dab561b
products:
  - AppExchange
---

# Secure Your Connected Apps and External Client Apps

These requirements apply to any Connected App or External Client App (ECA) that is included or used in connection with a Partner Application, provided or created by the Partner, and in use by more than two customer production orgs.

**important:** These requirements include specific deadlines for compliance. Failure to comply may result in the Partner Application’s AgentExchange de-listing, Salesforce’s temporary or permanent suspension of the Partner Application’s interoperation with Salesforce’s services, or both.

**note:** Starting in the Spring ‘26 release, you can't create new Connected Apps. Use ECAs instead. For more information, see [New Connected Apps Can No Longer Be Created in Spring ‘26 for Salesforce](https://help.salesforce.com/s/articleView?id=005228017&type=1).

## Proof Key for Code Exchange

PKCE (Proof Key for Code Exchange) protects the OAuth authorization code flow against interception attacks on authorization code, especially for public clients, like mobile apps. Partners must enable PKCE in the OAuth settings of their Salesforce Connected Apps and ECAs, regardless of whether the client is public or confidential.

**note:** After PKCE is enabled, partners won't be permitted to disable.

For Public Clients, the token exchange request must not include the client_secret parameter. The presence of the correct code_verifier parameter is the only mechanism for verifying the client's identity.

For Confidential Clients, the token exchange request must include both the code_verifier parameter, for code binding, and the client_secret parameter, for client authentication, in the `/services/oauth2/token` endpoint request.

Partners must also make sure that they implement the client changes referenced below. After PKCE is enabled, the Partner Application’s Connected Apps and ECAs won't work unless the client changes listed below are implemented.

Client changes:

- Generate code_verifier parameter: Create a high-entropy, random string (43-128 chars).
- Create code_challenge parameter: Hash the code_verifier, using SHA256 and BASE64URL to encode it.
- Authorization request: Include code_challenge and code_challenge_method=S256 parameters in the request to the authorization server.
- Token request: Send the original code_verifier parameter, not the hash, when exchanging the authorization code for an access token.

For more information, see [Enabling PKCE for OAuth for Salesforce External Client and Connected Apps](https://help.salesforce.com/s/articleView?id=005316703&type=1) and [Proof Key for Code Exchange (PKCE) Extension](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_pkce.htm&language=en_US&type=5).

## Refresh Token Rotation

Refresh Token Rotation (RTR) enhances security by invalidating the old refresh token, and replacing it with a new refresh token, after a new access token is issued. Stolen tokens are invalidated upon the next refresh token flow, which limits the window of opportunity for an attacker if a refresh token is compromised. It's a critical defense against long-term session hijacking.

Partners must have RTR enabled in the OAuth settings of all of their Salesforce Connected Apps and ECAs.

**note:** After RTR is enabled, Partners won't be permitted to disable.

Partners must also make sure that they implement the client changes referenced below. After RTR is enabled, the Partner Application’s Connected Apps and ECAs won't work unless the client changes listed below are implemented.

Client changes:

- Implement code changes to capture the new refresh token returned by the refresh token flow and store the new refresh token securely.
- Implement robust error handling to detect when a refresh token is rejected. Sometimes a failed refresh token flow indicates that the token was compromised.
- Applications that make parallel refresh token flow requests may encounter potential race conditions where multiple requests try to use the same, about-to-be-invalidated refresh token. Your client implementation should handle potential race conditions.

For more information, see [Force one-time-use Refresh Tokens - (RTR) Refresh Token Rotation](https://help.salesforce.com/s/articleView?id=005316711&type=1) and [OAuth 2.0 Refresh Token Flow for Renewed Sessions](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_refresh_token_flow.htm&type=5).

## Refresh Token 30-Day Idle Timeout

A refresh token time-to-live (TTL) defines the maximum time a refresh token remains valid. Implementing a shorter TTL for refresh tokens is a critical security measure that significantly reduces the window of opportunity for an attacker. By limiting the duration of a potential compromise, you can prevent unauthorized users from maintaining indefinite access to a system. Ultimately, these shorter expirations mitigate the risk of long-term persistence, ensuring that security remains tight and access stays within the hands of legitimate users.

It is important to keep the TTL for the refresh token as short as possible. With this security control Salesforce invalidates the idle refresh token after 30 days.

**Implementation:**

To turn on the control, go to the OAuth settings of your ECA or Connected App. Select **Limit Idle Refresh Token Time-to-Live (TTL) to 30 Days.**

Client changes:

- Each time a token is used within the 30 day-period, the idle TTL resets.
- To avoid re-authorizing, clients can initialize a refresh token flow before the 30-day limit and receive a new refresh token with a further 30-day TTL.

For more information, see [Limit the Idle Refresh Token TTL in External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.eca_limit_idle_refresh_token_ttl.htm&type=5) and [Limit Idle Refresh Token Time-to-Live (TTL) in Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_limit_idle_ttl.htm&type=5).

## Allowlist Ranges for Refresh Tokens

The Refresh Token IP Allowlist control provides an additional security layer by ensuring refresh token requests can originate only from a predefined set of allowed IP ranges owned by the client. This enforcement immediately rejects refresh token use from unknown IP addresses by blocking threat actors from using compromised tokens.

ECAs and Connected Apps using the Web Server flow should only request new tokens from your allowed IP ranges. As an ISV, you should identify these specific ranges and update your app configuration accordingly. Once configured, Salesforce automatically blocks any token requests originating from outside the allowed IP ranges.

**Implementation:**

To turn on the control, go to the OAuth settings of your ECA or Connected App. Turn on **Enforce Refresh Token IP Allowlist.**

- Configuration: In the Refresh Token IP Allowlist section of the configuration, add your IP ranges. The system automatically validates the request IP against these stored ranges during the token exchange process.
- IP Range Guidance: In general, avoid broad IP ranges. A total of 256 IP addresses are allowed across all IP ranges.
- Avoid configuring multiple callback URLs that have a mixed purpose. For example: avoid configuring HTTPS URL and a custom URL scheme as callback URLs for the same app.

**note:** Enable this feature only if your CA/ECA uses a callback URL that is not a:

- Localhost
- Salesforce org
- Custom URL scheme (For example: `sfdc://success`, `com.example.myapp://oauth/callback`, or `trailheadapp://auth/success`.

For more information, see [Set IP Allowlist Ranges for Refresh Tokens](https://help.salesforce.com/s/articleView?id=xcloud.set_ip_allowlist_for_refresh_tokens.htm&type=5).

## Review and Lock Security Controls

After all changes are implemented, ISVs must self-attest that the app is onboarded to all four security controls and all relevant client changes are complete. After the attestation is made, the security controls are locked and can’t be disabled. ISVs are allowed to update the IP ranges in the Connected App or ECA configuration if needed.

To self-attest and lock the security controls, click **Review Controls** at the top of the Connected App or ECA setup page. Select the controls you want to enforce. Note that only the controls that have been implemented appear on the self-attestation modal. Select **Confirm**.

The Review Controls banner is only available when at least one of the security controls is turned on.

**important:** Test to make sure all integrations are working with the new security controls turned on before the controls are locked.

For ECAs:

![Review ECA security controls screen.](https://developer.salesforce.com/docs/media/eca_review_controls.png)

![Attestation screen for ECAs.](https://developer.salesforce.com/docs/media/eca_lock_controls.png)

For Connected Apps:

![Review Connected App security controls.](https://developer.salesforce.com/docs/media/ca_review_controls.png)

![Confirm and lock security controls screen.](https://developer.salesforce.com/docs/media/ca_lock_controls.png)

## Deadlines for Implementation

All Partners must implement the preceding requirements for Connected Apps and ECAs by the deadlines set forth below.

| Security Feature             | Compliance Due Date |
| ---------------------------- | ------------------- |
| OAuth PKCE                   | May 11, 2026        |
| OAuth Refresh Token Rotation | May 11, 2026        |
| Refresh Token Idle TTL       | May 11, 2026        |
| Refresh Token IP Allowlist   | May 11, 2026        |

**important:** Failure to comply may result in the Partner Application’s AgentExchange de-listing, Salesforce’s temporary or permanent suspension of the Partner Application’s interoperation with Salesforce’s services, or both.

## Understand What Customers See

Customers can check their apps in the [Insights](https://help.salesforce.com/s/articleView?id=xcloud.monitor_app_insights.htm&type=5) page in Setup. Insights shows the security status of every Connected App and ECA in their org, including apps they installed from partners.

* A red indicator appears next to a packaged or installed app that doesn’t meet the requirements.  
* Insights lists the specific controls that the app hasn’t fully adopted.

Salesforce may direct customers to contact you if your application has failed to comply with one or more of the required security controls. You should be prepared to address questions from customers regarding your obligation to implement the required security controls.

## Report Suspicious Activity

Any suspicious activity or security incidents that impact a Partner’s applications or solutions and/or the customer integrations with a Partner’s applications or solutions must be reported by the Partner immediately to the Salesforce security team by emailing [security@salesforce.com](mailto:security@salesforce.com) for further investigation.

**See Also**

- [Connected Apps (CAs) and External Client Apps (ECAs) AgentExchange Security Review Submission Guidance](https://help.salesforce.com/s/articleView?id=005318040&type=1)
- [Comparison of Connected Apps and External Client Apps Features](https://help.salesforce.com/s/articleView?id=xcloud.connected_apps_and_external_client_apps_features.htm&type=5)
- [External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&type=5)
- [Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_overview.htm&type=5)
- [Limit the Idle Refresh Token TTL (Time-to-Live) to 30 Day](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_idle_refresh_token_ttl.htm&release=260&type=5)
- [Allow OAuth Refresh Tokens Only in Certain IP Ranges](https://help.salesforce.com/s/articleView?language=en_US&id=release-notes.rn_security_identity_refresh_token_ip_allowlist.htm&release=260&type=5)
