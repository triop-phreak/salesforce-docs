---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56f1b292fc86a21e9f4b11b761d6877606e98e6a7c1b9e4125964573223bbdbf
title: Content Security Policy Protection Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_content_security_policy_protection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_content_security_policy_protection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aace1b4a02883e53d4d86c34c32201e4e906465bcdccc911f478b39d6b45ee4f
description: Prevent users from bypassing security checks when viewing templates in Salesforce Classic using Internet Explorer, and enforce a rigorous framework that blocks unauthorized scripts and resources from executing within the platform.
products:
  - Security
release: "264"
---
# Content Security Policy Protection Control

Prevent users from bypassing security checks when viewing templates in Salesforce Classic using Internet Explorer, and enforce a rigorous framework that blocks unauthorized scripts and resources from executing within the platform.

## Control Name

Content Security Policy

## Recommended Configuration

- Disable Override Restriction on Accessing Email Templates in Salesforce Classic Using Internet Explorer
- Enable Stricter Content Security Policy

On the Session Settings Setup page, in the “Content Security Policy protection” section, deselect **Override Restriction on Accessing Email Templates in Salesforce Classic Using Internet Explorer** and select **Enable Stricter Content Security Policy**.

## Control Overview

Disabling **Override Restriction on Accessing Email Templates in Salesforce Classic Using Internet Explorer** prevents users from bypassing security checks when viewing templates in Salesforce Classic using Internet Explorer, while **Enable Stricter Content Security Policy** enforces a rigorous framework that blocks unauthorized scripts and resources from executing within the platform. Together, they ensure that sensitive content is protected from execution-based attacks regardless of the user's browser or interface choice.

## Security Risk If Not Configured

By leaving these protections disabled, you're essentially keeping a "backdoor" open for legacy Internet Explorer exploits that can bypass email template security and execute malicious code within a user's session. Additionally, without a stricter CSP, your org lacks the up to date security protection needed to block sophisticated Cross-Site Scripting (XSS) attacks, making it far easier for unauthorized scripts to hijack sessions or silently scrape sensitive record data.

## Threat Scenarios

An attacker leverages a legacy browser’s vulnerabilities to bypass email template restrictions and execute a malicious payload within the Salesforce Classic interface. Without Stricter CSP to act as a gatekeeper, this script is free to "phone home" by exfiltrating session tokens or sensitive record data to an external domain, effectively turning a simple page view into a silent, automated data breach.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The risk impact centers on a critical breach of data integrity and confidentiality, as attackers can leverage legacy browser exploits and cross-site scripts to hijack sessions or exfiltrate sensitive company information.

## Higher Risk When

Beyond the settings mentioned, the risk is significantly compounded by disabling Lightning Web Security (LWS) or Lightning Locker, as this removes the critical namespace isolation that prevents a single compromised component from accessing data across your entire UI. Additionally, misconfigurations such as allowing "unsafe-inline" scripts in your CSP Trusted URLs or failing to implement IP session locking and clickjack protection create an environment where session-hijacking and "man-in-the-browser" attacks can bypass standard authentication. Furthermore, overly permissive Guest User profiles or broad "View All Data" permissions can turn a minor script injection into a full-scale automated data breach.

## Low or No Risk When

Transitioning all users to the Lightning Experience and modern browsers acts as a primary deterrent by effectively deprecating the legacy Salesforce Classic and Internet Explorer attack vectors. Additionally, enforcing Multi-Factor Authentication (MFA) and Trusted or LOgin IP Range Restrictions ensures that even if a session is compromised via a cross-site script, it cannot be easily weaponized from an unauthorized device or location.

## Business and Integration Considerations

Implementing these controls requires a comprehensive audit of legacy browser usage and third-party dependencies, as stricter CSP and template restrictions can disrupt custom Lightning components, external integrations, and legacy workflows.

## Recommended Remediation

Update the Session Settings to enable Stricter Content Security Policy.

## Security Health Review Guidance

Security Health Review inspects the session settings including stricter CSP to align with security standards on how resources are loaded on lightning pages.

#### See Also

- [Modify Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&release=264.0.0&type=5 "Use the Session Settings screen to configure session security. You can configure settings such as the session connection type, timeout restrictions, and IP address ranges to protect against malicious attacks.")