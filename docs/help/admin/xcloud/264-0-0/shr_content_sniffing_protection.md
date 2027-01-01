---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90f246b5a508dfd213f1d8e34f50dece5da88ddde1f1ceff6cab2de160042d5c
title: Content Sniffing Protection Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_content_sniffing_protection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_content_sniffing_protection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4da37f703530410820719b252886ee793d3199bc8da66008280f25039f98a8bb
description: To prevent browsers from incorrectly interpreting files as executable scripts, Salesforce admins should enable "Enable Content Sniffing Protection" within the Session Settings menu.
products:
  - Security
release: "264"
---
# Content Sniffing Protection Control

To prevent browsers from incorrectly interpreting files as executable scripts, Salesforce admins should enable "Enable Content Sniffing Protection" within the Session Settings menu.

## Control Name

Content Sniffing Protection

## Recommended Configuration

On the Session Settings Setup page, in the “Content Sniffing protection” section, select **Enable Content Sniffing protection**.

## Control Overview

To prevent browsers from incorrectly interpreting files as executable scripts, Salesforce admins should enable **Enable Content Sniffing protection** within the Session Settings Setup page to enforce the X-Content-Type-Options: nosniff header.

## Security Risk If Not Configured

Not enabling Content Sniffing Protection allows browsers to ignore the server's declared file type and "guess" the MIME type based on a file's content, creating a vulnerability where a browser can execute a harmless-looking file (like an image or text file) as a malicious script. This oversight significantly increases the risk of Cross-Site Scripting (XSS) and drive-by download attacks.

## Threat Scenarios

An attacker uploads a malicious JavaScript payload disguised as a harmless .png or .txt file to a Salesforce Case or Experience Cloud portal. Without content sniffing protection enabled, an unsuspecting user's browser "guesses" the file's true nature and executes the hidden script, allowing the attacker to silently steal the user’s active session cookies and exfiltrate sensitive data.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

N/A

## Higher Risk When

The risk of MIME sniffing is significantly compounded by a lack of a robust Content Security Policy (CSP), which would otherwise serve as a secondary defense to block the execution of unauthorized scripts.

## Low or No Risk When

To offset the absence of content sniffing protection, organizations should implement a strict Content Security Policy (CSP) that explicitly blocks the execution of unauthorized or inline scripts, acting as a secondary firewall against "sniffed" payloads.

Also, deploying automated malware and file-type scanning for all uploads ensures that malicious files—scripts disguised as images—are intercepted and neutralized before a browser ever has the chance to misinterpret them.

## Business and Integration Considerations

N/A

## Recommended Remediation

Enable content sniffing protection.

## Security Health Review Guidance

Security Health Review inspects the Session Settings configuration to verify Content Sniffing Protection is enabled, aligning with industry best practice.

#### See Also

- [Modify Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&release=264.0.0&type=5 "Use the Session Settings screen to configure session security. You can configure settings such as the session connection type, timeout restrictions, and IP address ranges to protect against malicious attacks.")