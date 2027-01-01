---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73db1c6bff7fea3bab0b1fd5d2fc41f48ad63f600497675af1d62d38c1198749
title: "API (Enable OAuth Settings): Enable Refresh Token Rotation Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_api_enable_oauth_settings_enable_refresh_token_rotation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_api_enable_oauth_settings_enable_refresh_token_rotation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81eab93fadd9b25460f359f5343fda73f7c048e4f398969ce27172de8d4838f1
description: This control invalidates and replaces each refresh token with a new one every time it is used to obtain a new access token.
products:
  - Security
release: "264"
---
# API (Enable OAuth Settings): Enable Refresh Token Rotation Control

This control invalidates and replaces each refresh token with a new one every time it is used to obtain a new access token.

## Control Name

Connected Apps: API (Enable OAuth Settings): Enable Refresh Token Rotation

## Recommended Configuration

Enable Refresh Token Rotation.

## Control Overview

This control invalidates and replaces each refresh token with a new one every time it is used to obtain a new access token.

## Security Risk If Not Configured

Without rotation, a refresh token is "static" and long-lived, meaning if it is ever stolen, it can be used indefinitely to generate new sessions without the attacker ever needing the user's password or MFA.

## Threat Scenarios

An attacker exfiltrates a refresh token from a user's local device storage or a compromised logs file and uses it to maintain persistent, silent access to the Salesforce org long after the original user has logged out.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The lack of rotation allows for "infinite session persistence," enabling an adversary to dwell in the environment undetected for months and systematically exfiltrate data.

## Higher Risk When

The risk is significantly higher for public clients (mobile and single-page apps) that store tokens in less secure browser or device environments where they are more susceptible to theft by malicious software.

## Low Risk When

When Refresh Token Rotation is paired with PKCE (Proof Key for Code Exchange) and short-lived access tokens, making sure that any stolen token is effectively "single-use", and the attacker can’t mathematically prove that they are the original requester to get a new one.

## Business and Integration Considerations

Enabling rotation requires the client application to be capable of updating its stored refresh token after every call, as failing to save the new token will result in the app being "locked out" during its next sync attempt.

## Recommended Remediation

Go to the OAuth Settings of the Connected App and select the checkbox for "Enable Refresh Token Rotation."

## Security Health Review Guidance

Security Health Review identifies Refresh Token Rotation as a critical "Zero Trust" mechanism that drastically reduces the "blast radius" of a stolen credential by making every token a single-use asset.

#### See Also

- [Enable OAuth Settings for API Integration](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_api_integration.htm&type=5&language=en_US)
- [Force one-time-use Refresh Tokens - (RTR) Refresh Token Rotation](https://help.salesforce.com/s/articleView?id=005316711&type=1&language=en_US)