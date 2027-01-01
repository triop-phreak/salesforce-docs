---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d008c3a10c0df0a7cc797f36b295517f194bdc9c985ff9ebc5e08e064701a4a
title: "Security: Enable Refresh Token Rotation Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_security_enable_refresh_token_rotation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_security_enable_refresh_token_rotation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96bd162573e84f0ee0c7665a7e1d76101a0e48cbaec7442212908f5ffc5baaf4
description: This security setting invalidates and replaces each refresh token with a new, single-use token whenever a client uses it to obtain a new access token.
products:
  - Security
release: "264"
---
# Security: Enable Refresh Token Rotation Control

This security setting invalidates and replaces each refresh token with a new, single-use token whenever a client uses it to obtain a new access token.

## Control Name

External Client Apps: Security: Enable Refresh Token Rotation

## Recommended Configuration

Enable Refresh Token Rotation.

## Control Overview

This security setting invalidates and replaces each refresh token with a new, single-use token whenever a client uses it to obtain a new access token.

## Security Risk If Not Configured

Without rotation, a compromised refresh token remains valid indefinitely or until its expiration, allowing an attacker to maintain persistent, unauthorized access to the environment without ever needing to re-authenticate.

## Threat Scenarios

An attacker extracts a static refresh token from a local device or application log and uses it to programmatically generate a continuous stream of valid access tokens, effectively establishing a permanent backdoor into the Salesforce instance.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to implement rotation facilitates long-term data exfiltration and undetected account takeover, as the attacker can stay logged in even if the legitimate user changes their password or completes a multi-factor authentication challenge.

## Higher Risk When

The risk is higher for public clients like mobile or single-page applications that store tokens in less secure local environments and for integrations that have been granted broad administrative permissions.

## Low Risk When

If the company enforces very short absolute lifespans for all refresh tokens and uses strict IP address filtering to ensure that tokens are only used from known, trusted networks.

## Business and Integration Considerations

Enabling rotation requires the client application to be capable of handling the updated refresh token returned in every exchange and successfully persisting the new value to avoid synchronization failures.

## Recommended Remediation

Go to the OAuth settings of the External Client App and select the checkbox to turn on refresh token rotation.

## Security Health Review Guidance

Security Health Review identifies refresh token rotation as a mandatory defense-in-depth standard for session management, so that the window of opportunity for a stolen bearer token is limited to a single transaction.

#### See Also

- [Configure the External Client App OAuth Settings](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&type=5&language=en_US)