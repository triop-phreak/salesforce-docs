---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4781292ba1739c930e8438afb709e71f158a9f4f0cffd1fe37a87cbc949db522
title: Clickjack Protection Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_clickjack_protection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_clickjack_protection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9007c71d67909f0cc94ba963b45ceda2197f53f245267eca127d500adbc40c4
description: Salesforce provides Clickjack Protection settings to protect your organization from UI redress attacks.
products:
  - Security
release: "264"
---
# Clickjack Protection Control

Salesforce provides Clickjack Protection settings to protect your organization from UI redress attacks.

## Control Name

Clickjack Protection

## Recommended Configuration

- Enable clickjack protection for Setup pages
- Enable clickjack protection for non-Setup Salesforce pages
- Enable clickjack protection for customer Visualforce pages with standard headers
- Enable clickjack protection for customer Visualforce pages with headers disabled

On the Session Settings Setup page, in the Clickjack Protection section, enable all settings.

## Control Overview

To protect your organization from UI redress attacks, Salesforce provides Clickjack Protection settings that prevent malicious websites from embedding your Salesforce pages, such as Setup or custom Visualforce pages, within an invisible iframe.

## Security Risk If Not Configured

Not enabling clickjack protection exposes your users to UI Redress attacks, where an attacker embeds your Salesforce pages into an invisible iframe on a malicious site to trick them into performing unintended actions like deleting records or granting permissions. This oversight creates a high risk of unauthorized data modification and account compromise, as legitimate user interactions are hijacked to execute malicious commands without the user's knowledge.

## Threat Scenarios

An attacker lures an authenticated Salesforce user to a malicious website that hosts an invisible iframe of a sensitive Salesforce page, such as a User Deactivation or Record Deletion screen, directly over a decoy button like "Claim Your Prize." When the user clicks the decoy, they unknowingly execute the hidden Salesforce command, potentially resulting in the unauthorized deletion of critical customer data or the elevation of an attacker's own system permissions without any visible warning.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The core risk impact involves a critical compromise of data confidentiality and system integrity, where the exploitation of unmitigated vulnerabilities leads to unauthorized data exfiltration, fraudulent administrative actions, and severe regulatory non-compliance.

## Higher Risk When

The risk is significantly heightened by an overly permissive Trusted Domains list, which can allow untrusted or compromised external sites to bypass framing restrictions and host invisible Salesforce components. Additionally, neglecting to enable clickjack protection for custom Visualforce pages or Experience Cloud sites while only securing the internal setup creates a vulnerable "backdoor" for attackers to target non-administrative users.

## Low or No Risk When

To minimize the risks of clickjacking, organizations can utilize Trusted Domains for Inline Frames to explicitly whitelist only authorized external sites, ensuring that framing is restricted to known-safe environments. Additionally, adopting Lightning Web Components (LWC) with secure API integrations allows for native data rendering without the need for iframes, effectively eliminating the primary attack vector while maintaining a Least Privilege model to limit the potential damage of any accidentally hijacked clicks.

## Business and Integration Considerations

Implementing clickjack protection requires a comprehensive audit of all external portals and third-party applications that iframe Salesforce pages to ensure they are correctly allowlisted, as overly restrictive settings can break business-critical integrations and customer-facing workflows.

## Recommended Remediation

Enable the clickjack protection in Salesforce Session Settings.

## Security Health Review Guidance

Security Health Review inspects the session settings setup of the org to verify that clickjack protection is enabled in alignment with best practices.

#### See Also

- [Configure Clickjack Protection](https://help.salesforce.com/s/articleView?id=xcloud.security_clickjack_protection_configure.htm&release=264.0.0&type=5 "Clickjacking is a type of attack that tricks users into clicking something, such as a button or link. The click sends an HTTP request that performs malicious actions that can lead to data intrusion, unauthorized emails, changed credentials, or similar results. To help protect against this kind of attack, most Salesforce pages can only be served in an inline frame by a page on the same domain. Learn which types of pages can be framed and how to configure the related clickjack settings.")