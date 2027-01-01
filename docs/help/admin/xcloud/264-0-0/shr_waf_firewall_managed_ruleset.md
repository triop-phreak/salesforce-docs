---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c665625739b27117ab5b9aec65cdfcaf2f5eb85067b0008eccc5bb8988e2e407
title: WAF Firewall Managed Ruleset Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_waf_firewall_managed_ruleset.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_waf_firewall_managed_ruleset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ca811142f4ed3440aaa818da76e4f1d724573a61f2c2d87aa630fbefd83ab5f
description: This control activates a pre-configured layer of security rules within the Salesforce Content Delivery Network (CDN) to inspect incoming web traffic and block common malicious patterns before they reach your site.
products:
  - Security
release: "264"
---
# WAF Firewall Managed Ruleset Control

This control activates a pre-configured layer of security rules within the Salesforce Content Delivery Network (CDN) to inspect incoming web traffic and block common malicious patterns before they reach your site.

## Control Name

WAF Firewall Managed Ruleset

## Recommended Configuration

In Salesforce CDN Settings, enable WAF Firewall Managed Ruleset.

## Control Overview

This control activates a pre-configured layer of security rules within the Salesforce Content Delivery Network (CDN) to inspect incoming web traffic and block common malicious patterns before they reach your site.

## Security Risk If Not Configured

Without an active WAF, your Experience Cloud site is directly exposed to automated attacks, such as SQL injection and cross-site scripting, which aim to exploit vulnerabilities in web code to steal data or disrupt services.

## Threat Scenarios

An attacker uses an automated botnet to launch a Distributed Denial of Service (DDoS) attack or a "credential stuffing" campaign, overwhelming your portal and potentially gaining unauthorized access through sheer volume.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The absence of a WAF leads to increased downtime, potential data breaches, and higher resource consumption, as the Salesforce platform must process malicious traffic that could have been blocked at the edge.

## Higher Risk When

Public-facing portals handle sensitive customer data or financial transactions, as these sites are primary targets for global hacking groups and automated vulnerability scanners.

## Low Risk When

The site is purely informational with no authenticated login or if the company uses a third-party, enterprise-grade edge security provider to filter traffic before it reaches Salesforce.

## Business and Integration Considerations

Implementing the managed ruleset may require monitoring to make sure that legitimate users aren’t blocked by security signatures that misidentify their traffic as a threat.

## Recommended Remediation

Go to Experience Workspaces>Administration>Emails, select External Services, and within the CDN Settings, enable the WAF Managed Ruleset.

## Security Health Review Guidance

Security Health Review identifies the WAF Managed Ruleset as a perimeter defense layer that acts at the entry point of the network, requiring its use to provide a proactive shield against the changing variety of web-based threats and automated exploits.

#### See Also

- [Edit Settings for the Salesforce CDN](https://help.salesforce.com/s/articleView?id=platform.community_builder_cdn_edit_settings.htm&type=5&language=en_US)