---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0477fa8cffaa95e0002c6a0491ed36ff4611b00e5a7292b4fffe27ca4e5ae30
title: Secure Connections (HTTPS) Settings Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_secure_connections_https_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_secure_connections_https_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d20dd55368e48eec0eae87d0059c8e08ba1ece144b08731c116f8f99c5da67f
description: This multi-layered control framework strengthens session integrity by enforcing continuous IP validation for every request and shielding session tokens from unauthorized script access via the HTTPOnly attribute.
products:
  - Security
release: "264"
---
# Secure Connections (HTTPS) Settings Control

This multi-layered control framework strengthens session integrity by enforcing continuous IP validation for every request and shielding session tokens from unauthorized script access via the HTTPOnly attribute.

## Control Name

Secure Connections (HTTPS) Settings

## Recommended Configuration

- Enable Force relogin After Login-As-User
- Enable Require HttpOnly attribute
- Enable Enforce login IP ranges on every request
- Enable Use POST requests for cross-domain sessions

On the Session Settings Setup page, in the Session Settings section, select **Force relogin after Login-As-User**, **Require HttpOnly attribute**, **Enforce login IP ranges on every request**, and **Use POST requests for cross-domain sessions**.

## Control Overview

This multi-layered control framework strengthens session integrity by enforcing continuous IP validation for every request and shielding session tokens from unauthorized script access via the HTTPOnly attribute. Furthermore, it prevents session leakage during cross-domain navigation by using POST requests and ensures administrative accountability by requiring a fresh login immediately following any "Login-As" session.

## Security Risk If Not Configured

Failure to turn on these controls exposes sessions via Cross-Site Scripting (XSS) attacks and URL leakage during cross-domain navigation, significantly increasing the risk of session hijacking. Furthermore, the organization faces unauthorized access persistence if users move to untrusted networks mid-session or if administrators maintain active sessions after impersonating users without re-authentication.

## Threat Scenarios

An attacker exploits a cross-site scripting (XSS) vulnerability to steal a session cookie that lacks HTTPOnly protection, then seamlessly maintains access from an untrusted network because the system fails to re-verify the user's IP address on every request. Meanwhile, sensitive session IDs are leaked through browser logs during cross-domain navigation, and a hijacked admin account remains active and unchallenged long after a "Login-As" session has concluded.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The number of users, various profiles assigned to the users and data or objects to which each profile has access.

## Higher Risk When

The risk of leaving these settings disabled is significantly heightened by a lack of a robust Content Security Policy (CSP), which leaves the system vulnerable to scripts that can easily scrape session cookies if the HTTPOnly attribute is missing.

## Low or No Risk When

To mitigate the risks when these specific session security settings are not enabled, you can implement a "Defense-in-Depth" strategy using these compensatory controls:

- Mandatory Multi-Factor Authentication (MFA): Even if a session ID is leaked via a URL (missing POST) or stolen via a script (missing HTTPOnly), an attacker will still be challenged for a second factor if they attempt to perform high-risk actions or re-establish access.
- Stricter Session Timeouts: If you aren't forcing a relogin after a "Login-As" session, reducing the global session timeout (for example, to 15 or 30 minutes) limits the window of opportunity for an unattended or hijacked session to remain valid.
- Profile-Level Login IP Ranges: While "enforce on every request" is ideal, setting strict IP ranges at the Profile level still makes sure that the initial session can only be established from a trusted network.
- Robust Content Security Policy (CSP): A well-configured CSP can prevent malicious scripts from executing in the first place, which significantly reduces the danger of not having the HTTPOnly attribute on your cookies.
- Strict Input Sanitization & Output Encoding: By preventing Cross-Site Scripting (XSS) at the code level (LWC/Aura components), you remove the primary method an attacker would use to steal session tokens that lack HTTPOnly protection.

## Business and Integration Considerations

Implementing these controls significantly boosts security, but frequent re-logins after support sessions can disrupt mobile users if their IP addresses rotate during a session.

## Recommended Remediation

Implement secure connection settings on the platform.

## Security Health Review Guidance

Security Health Review inspects whether the Secure connection settings are enforced in the org to secure the sessions.

#### See Also

- [Modify Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&release=264.0.0&type=5 "Use the Session Settings screen to configure session security. You can configure settings such as the session connection type, timeout restrictions, and IP address ranges to protect against malicious attacks.")