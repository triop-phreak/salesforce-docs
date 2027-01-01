---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d68c8c7de5d7d29efc61f583881cca5160401eb18e5b9032557f49262d653d58
title: Embedded Login Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_embedded_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_embedded_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05120efd727bff8018188cd4b2ae8262d76fe7b655c69d442662a8a87f964cb3
description: Embedded Login is a legacy feature that lets you put a login form directly on an external webpage using a small piece of JavaScript.
products:
  - Security
release: "264"
---
# Embedded Login Control

Embedded Login is a legacy feature that lets you put a login form directly on an external webpage using a small piece of JavaScript.

## Control Name

Embedded Login

## Recommended Configuration

With Salesforce Identity Embedded Login, customers can integrate Salesforce login capabilities into their own external website. This control is not recommended.

## Control Overview

Embedded Login is a legacy feature that lets you put a login form directly on an external webpage using a small piece of JavaScript and an `<iframe>`\-like structure.

## Security Risk If Not Configured

Embedded Login is not recommended because it creates a high risk of clickjacking and cross-site scripting (XSS), as the login interface is technically "hosted" inside an external, third-party site rather than on a dedicated, secure Salesforce domain.

## Threat Scenarios

An attacker compromises the hosting web server and injects malicious code into the embedded login script to "sniff" and capture user credentials as they are typed into the form.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Because the authentication occurs within an external frame, the user loses the visual security of the Salesforce-branded URL bar, making it nearly impossible for them to verify they are interacting with a legitimate login portal.

## Higher Risk When

If the hosting website does not have a strict Content Security Policy (CSP) or if it lacks specific security headers that tell the browser exactly which domains are authorized to show the login form in a frame, leaving the site open to hijacking by unauthorized third-party pages.

## Low Risk When

The scenario is lower risk only when the external site is fully managed, highly secure, and uses the most restrictive browser-based security headers to isolate the embedded login code.

## Business and Integration Considerations

Maintaining Embedded Login requires heavy developer maintenance to make sure the third-party site’s JavaScript remains compatible with Salesforce's evolving security updates and cookie-handling policies.

## Recommended Remediation

Rather than using Embedded Login, organizations should migrate to Headless Identity for a custom UI or use standard OAuth 2.0 Redirect Flows to make sure that authentication happens on a hardened Salesforce domain.

## Security Health Review Guidance

Security Health Review does not recommend use of Embedded login due to its reliance on iframes, which introduces significant clickjacking risks and frequent session failures caused by modern browser restrictions on third-party cookies.

#### See Also

- [Embedded Login](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_embedded_login_use_cases.htm&type=5&language=en_US)