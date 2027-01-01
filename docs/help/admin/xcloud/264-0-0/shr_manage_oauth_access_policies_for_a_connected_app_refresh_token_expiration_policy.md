---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0be8495276fd88196fecb80e77dee55ea97f9405cbc0eef013e9748715e3bdef
title: "Manage OAuth Access Policies for a Connected App: Refresh Token Expiration Policy Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_manage_oauth_access_policies_for_a_connected_app_refresh_token_expiration_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_manage_oauth_access_policies_for_a_connected_app_refresh_token_expiration_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38b3588c8d7a6041b01638c18c9b83e61f20ae47badef5ac4c6747feec6e62db
description: This policy makes sure that a refresh token is strictly "one-time use," meaning it’s instantly invalidated the moment it’s used to request a new access token.
products:
  - Security
release: "264"
---
# Manage OAuth Access Policies for a Connected App: Refresh Token Expiration Policy Control

This policy makes sure that a refresh token is strictly "one-time use," meaning it’s instantly invalidated the moment it’s used to request a new access token.

## Control Name

Manage OAuth Access Policies for a Connected App: Refresh Token Expiration Policy

## Recommended Configuration

Refresh Token Policy - Immediately expire refresh token.

## Control Overview

This policy makes sure that a refresh token is strictly "one-time use," meaning it’s instantly invalidated the moment it’s used to request a new access token.

## Security Risk If Not Configured

Without immediate expiration, a refresh token remains valid for multiple uses until it hits its time-based deadline, leaving a window of opportunity for an attacker to reuse a stolen token even after the legitimate user has already refreshed their session.

## Threat Scenarios

An attacker intercepts a valid refresh token from a network logs file or local storage and uses it to generate multiple access tokens from a different device before the original token would have naturally expired.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Failing to expire tokens immediately allows for "concurrent session hijacking," where both the legitimate user and the attacker can maintain active, independent access to the same account simultaneously.

## Higher Risk When

For public clients (mobile or browser apps) that do not use PKCE, as there is no secondary cryptographic proof required to "reuse" the still-valid refresh token.

## Low Risk When

Refresh Token Rotation is already enabled, as rotation technically enforces the immediate expiration of the old token as part of its standard "swap" logic.

## Business and Integration Considerations

Implementing immediate expiration requires the client application to have robust error-handling and reliable, synchronous data saving to make sure that it doesn't lose the newly issued token during the exchange, which would result in an immediate user lockout.

## Recommended Remediation

Go to the OAuth Policies of the Connected App and set the Refresh Token Policy to "Immediately expire refresh token."

## Security Health Review Guidance

Security Health Review identifies immediate expiration as a critical "Anti-Replay" control so that any compromised token has the absolute shortest possible utility for an adversary.

#### See Also

- [Manage OAuth Access Policies for a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_manage_oauth.htm&type=5&language=en_US)
- [Force one-time-use Refresh Tokens - (RTR) Refresh Token Rotation](https://help.salesforce.com/s/articleView?id=005316711&type=1&language=en_US)