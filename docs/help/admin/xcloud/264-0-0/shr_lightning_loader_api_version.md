---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e35da6ac195c820c6d22f3696ca32d29cc093484ece54b6043305f92b3c7fd32
title: Lightning Loader API Version Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_lightning_loader_api_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_lightning_loader_api_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46f624da99146623b57c0abee1ecf0a8b08fde69d3f0c5c12300f50467babbbe
description: Enabling the latest Lightning Locker API version is a security control that ensures all Lightning components in your organization are governed by the most recent security patches.
products:
  - Security
release: "264"
---
# Lightning Loader API Version Control

Enabling the latest Lightning Locker API version is a security control that ensures all Lightning components in your organization are governed by the most recent security patches.

## Control Name

Lightning Loader API Version

## Recommended Configuration

Use security enhancements in the API version. On the Session Settings Setup page, in the Lightning Locker API Version section, select the most recent API version where the components worked correctly.

## Control Overview

Enabling the latest Lightning Locker API version is a security control that ensures all Lightning components in your organization are governed by the most recent security patches and architectural enhancements provided by Salesforce. By selecting the current version in Session Settings, administrators force components to adhere to the latest browser-level protections—such as refined DOM isolation and cross-site scripting (XSS) mitigations—ensuring that even legacy components benefit from modern defense-in-depth strategies.

## Security Risk If Not Configured

Not enabling the latest Lightning Locker API version leaves your organization exposed to known security vulnerabilities and Cross-Site Scripting (XSS) risks.

## Threat Scenarios

In an environment running an outdated Lightning Locker API version, a threat actor or a malicious managed package could exploit known, unpatched vulnerabilities that are strictly blocked in the latest versions. By leveraging these older, less-restrictive security rules, the attacker can execute arbitrary JavaScript to bypass DOM isolation, allowing them to silently scrape sensitive data from other components or hijack the user's session without detection.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The primary risk impact is leaving your organization vulnerable to known, patched security flaws while simultaneously increasing the likelihood of performance degradation and integration failures as legacy isolation rules fall out of sync with modern browser security standards.

## Higher Risk When

The risk of data exfiltration is significantly amplified by permissive Content Security Policy (CSP) or CORS configurations, which can inadvertently allow unauthorized scripts to run or provide a clear path for sending stolen data to malicious external domains.

## Low or No Risk When

To minimize the risk when the latest Lightning Locker API version is not yet enabled, organizations should implement a Strict Content Security Policy (CSP) to prevent the execution of unauthorized scripts and block data exfiltration to untrusted domains.

## Business and Integration Considerations

Implementing the latest Lightning Locker API version requires thorough regression testing in a sandbox to ensure that custom components and third-party managed packages remain compatible with updated security restrictions—such as stricter HTML sanitization and blocked JavaScript APIs—which could otherwise lead to functional breakages or runtime errors.

## Recommended Remediation

Enable the latest API version. Lightning Locker enhances security with each API Update.

## Security Health Review Guidance

N/A - Currently not inspected by the Security Health Review tool.

#### See Also

- [Modify Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&release=264.0.0&type=5 "Use the Session Settings screen to configure session security. You can configure settings such as the session connection type, timeout restrictions, and IP address ranges to protect against malicious attacks.")