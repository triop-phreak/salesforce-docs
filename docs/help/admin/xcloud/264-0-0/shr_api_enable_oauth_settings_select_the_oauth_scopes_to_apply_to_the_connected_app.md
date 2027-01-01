---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27648a654d8bd933e9f205f8b82d55bec5e1d8bb9cc9ba26027777cbe2273996
title: "API (Enable OAuth Settings): Select the OAuth Scopes to Apply to the Connected App Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_api_enable_oauth_settings_select_the_oauth_scopes_to_apply_to_the_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_api_enable_oauth_settings_select_the_oauth_scopes_to_apply_to_the_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd57ac8c7538c2918dc6048050fd7f7d81edb60505a6964c98887301da17dff2
description: OAuth scopes are the "permissions of the token" that define exactly what data and actions a connected app can perform on behalf of a user.
products:
  - Security
release: "264"
---
# API (Enable OAuth Settings): Select the OAuth Scopes to Apply to the Connected App Control

OAuth scopes are the "permissions of the token" that define exactly what data and actions a connected app can perform on behalf of a user.

## Control Name

Connected Apps: API (Enable OAuth Settings): Select the OAuth scopes to apply to the connected app

## Recommended Configuration

Selected OAuth Scopes - Select the OAuth scopes to apply to the connected app.

## Control Overview

OAuth scopes are the "permissions of the token" that define exactly what data and actions a connected app can perform on behalf of a user. By selecting specific scopes, Salesforce admins apply the Principle of Least Privilege at the integration layer, making sure that even if an app is authenticated, it is restricted to a predefined subset of Salesforce resources (for example, only API access or only identity information).

## Security Risk If Not Configured

When granular scopes are not enabled (or if "Full Access" is used by default), the connected app inherits the full permission set of the authorizing user, regardless of whether the app actually needs it. This creates a security gap where a simple integration for a specific task (for example: sending emails) could potentially be used to delete records, export the entire database, or modify system metadata.

## Threat Scenarios

An attacker tricks a user into authorizing a connected app that has been granted broad scopes like `full_access`. After they are authorized, the attacker uses the resulting token to programmatically exfiltrate PII and sensitive CRM data via the REST API, bypassing the user's manual interface entirely.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

An exponentially larger "blast radius" in the event of a credential theft. If an integration partner is breached, an over-privileged OAuth token allows the attacker to move laterally across your org, leading to mass data exfiltration.

## Higher Risk When

The risk is significantly higher when the `full` or `web` scopes are assigned, as these grant nearly unrestricted access to the Salesforce environment. The risk is further amplified if the connected app is associated with a System Administrator or a high-privilege integration user, as the token inherits those broad administrative powers.

## Low Risk When

When the app is restricted to a single, specific scope such as `api` (Manage user data via APIs) and is paired with a Dedicated Integration User. By limiting the user's profile permissions and the app's OAuth scopes simultaneously, you restrict the integration's capabilities.

## Business and Integration Considerations

Enforcing narrow scopes requires a deep understanding of the third-party application's technical requirements to avoid "Insufficient Permissions" errors that break the integration. This requires balancing security with agility, as overly restrictive scopes may require frequent manual updates as the vendor's application features evolve.

## Recommended Remediation

- Audit Existing Scopes: Review all active connected apps in the Connected Apps OAuth Usage Setup page.
- Apply Least Privilege: Edit the Connected App settings to remove broad scopes and replace them with the minimum required (typically `api`, `openid`, and `refresh_token`), then rotate or revoke existing tokens to force the new policy.

## Security Health Review Guidance

Security Health Review identifies this as a contextual security gap. Selective scopes allow for granular, role-based data access within a single integrated application.

#### See Also

- [Enable OAuth Settings for API Integration](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_api_integration.htm&type=5&language=en_US)
- [OAuth Tokens and Scopes](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_tokens_scopes.htm&type=5&language=en_US)