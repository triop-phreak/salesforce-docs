---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dadd86f29f154c603f65cbad03d3973edbc957c3a9c17f37773408a2b491e61e
title: Cross-Origin Security Headers Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_cross_origin_security_headers.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_cross_origin_security_headers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d30a293b23f56cd7b976b4fa6f4763bccfaf03f2ce50bcd35212ab587ce7a87
description: Enabling Cross-Origin Opener Policy (COOP) and Cross-Origin Embedder Policy (COEP) in Salesforce session settings.
products:
  - Security
release: "264"
---
# Cross-Origin Security Headers Control

Enabling Cross-Origin Opener Policy (COOP) and Cross-Origin Embedder Policy (COEP) in Salesforce session settings.

## Control Name

Cross-Origin Security

## Recommended Configuration

- Enable Cross-Origin Opener Policy (COOP)
- Enable Cross-Origin Embedder Policy (COEP)

On the Session Settings Setup page, in the Visualforce Cross-Origin Security Headers section, select **Cross-Origin Opener Policy (COOP)** and **Cross-Origin Embedder Policy (COEP)**.

## Control Overview

Enabling **Cross-Origin Opener Policy (COOP)** and **Cross-Origin Embedder Policy (COEP)** in Salesforce session settings is a security control that establishes a "cross-origin isolated" environment by isolating the page's browsing context from external windows and requiring all embedded resources to explicitly opt-in via CORS headers. This prevents malicious cross-origin documents from interacting with your Salesforce pages or using side-channel attacks like Spectre to leak sensitive data from the browser's memory.

## Security Risk If Not Configured

Not enabling **Cross-Origin Opener Policy (COOP)** and **Cross-Origin Embedder Policy (COEP)** exposes the browser session to Spectre-style side-channel attacks, where a malicious site can potentially read sensitive data—such as session tokens or record details—directly from the browser's process memory.

## Threat Scenarios

A user visits a malicious website in one browser tab while their Salesforce session is active in another, allowing the attacker to exploit the lack of process-level isolation. Using side-channel techniques like Spectre, the malicious site can then silently read sensitive data—such as session tokens or private record details—directly from the browser’s shared memory.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Failing to implement these controls creates a significant operational risk, as it leaves the organization vulnerable to data exfiltration via malicious cross-origin windows, while conversely, a sudden enablement without proper testing can break critical third-party integrations, iframes, and OAuth-based authentication flows.

## Higher Risk When

The risk of side-channel attacks is significantly worsened by a lack of a robust Content Security Policy (CSP) and missing Cross-Origin Resource Policy (CORP) headers, which together fail to restrict the loading of malicious scripts and unauthorized sub-resources.

Furthermore, the absence of strict CORS configurations and unmonitored "Trusted URLs" allows external domains to easily load your Salesforce pages in their own browsing context, creating a much larger attack surface for data-leaking exploits.

## Low or No Risk When

To minimize the risk of cross-origin data leaks when COOP and COEP are not enabled, organizations should implement a Strict Content Security Policy (CSP) to restrict the loading of external scripts and resources to only verified and trusted domains.

Additionally, enforcing short session timeouts, requiring Multi-Factor Authentication (MFA), and using Salesforce Shield Event Monitoring can provide a vital layer of defense-in-depth by reducing the window for side-channel attacks and providing real-time detection of suspicious data access patterns.

## Business and Integration Considerations

Evaluate how your organization interacts with external content and third-party windows. These headers are used to achieve a "cross-origin isolated" state, which protects against Spectre-style attacks but can also break existing functionality.

## Recommended Remediation

Enable COOP and COEP in Session Settings.

## Security Health Review Guidance

Security Health Review inspect the Session Settings configuration verifying COOP and COEP is enabled aligning with industry best practice.

#### See Also

- [Restrict Page Resource Requests with Cross-Origin Embedder Policy (COEP)](https://help.salesforce.com/s/articleView?id=xcloud.security_coep.htm&release=264.0.0&type=5 "To safeguard your custom Visualforce pages, only allow content from external sources that trust your page. When you enable the Cross-Origin Embedder Policy (COEP) setting, externally sourced embedded content loads only when the origin explicitly states that your page or domain can load its content. Embedded content can include images, documents, and widgets.")
- [Protect Your Visualforce Pages with Cross-Origin Opener Policy (COOP)](https://help.salesforce.com/s/articleView?id=xcloud.security_coop.htm&release=264.0.0&type=5 "Help shield your custom Visualforce pages from external attacks. When you enable Cross-Origin Opener Policy (COOP), each top-level custom Visualforce page opens in a new browsing context group. This process prevents direct access between other browser tabs and your Visualforce page and the page’s content.")