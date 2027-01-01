---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 405b244373ee4868f0d6c332acebb5e770a82297427030a03035c57bea4919b5
title: IP Allowlisting on Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_ip_allowlisting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7afe594d99bae91bdd0e1632f5e064781de18df8796da2e9f955d3c55a39f549
description: Prefer mutual TLS, Private Connect, or domain allowlisting. Use published Hyperforce IP ranges only when business or compliance requirements call for an allowlist.
products:
  - Cross Cloud
release: "264"
---
# IP Allowlisting on Hyperforce

Prefer mutual TLS, Private Connect, or domain allowlisting. Use published Hyperforce IP ranges only when business or compliance requirements call for an allowlist.

Hyperforce runs on public cloud infrastructure where IP addresses change frequently, making IP allowlists difficult to maintain.

## Inbound and Outbound Traffic

Treat inbound and outbound traffic as two different problems.

Inbound is traffic from your users, browsers, or servers to Salesforce. Think logging in, calling the API, or loading Lightning pages. The Salesforce Edge Network uses Anycast DNS to send that traffic to the nearest Edge location. The address a user sees is the Edge location near them, not a single address for your Hyperforce instance. Users in different regions see different addresses, so an inbound allowlist that covers only one region can block people and integrations elsewhere. For this traffic, domain allowlisting or mutual TLS is a better choice.

Outbound is traffic from Salesforce to a system you control — Apex callouts, Named Credentials, outbound messages, or webhooks. Edge doesn’t change those source addresses. If the receiving system filters by IP, allow the Hyperforce outbound ranges, or a product-specific list if that product hasn’t moved onto the published ranges yet.

## IPv6 on Hyperforce

IPv6 support on Hyperforce is a staged rollout. It isn’t generally available for every org yet.

- Government Cloud customers are first, beginning in 2026.
- For other commercial Hyperforce orgs, full IPv6 support isn’t expected before 2027.
- Salesforce gives at least 30 days’ notice and updated IP ranges before IPv6 is required for your org.

If you’re a Government Cloud customer on the IPv6 track, include both IPv4 and IPv6 blocks from the Hyperforce IP JSON file. For other commercial customers, IPv4 allowlisting is still the current requirement.

Salesforce contacts affected orgs before IPv6 is turned on. Don’t add IPv6 blocks unless you’ve heard from Salesforce that your org is on the IPv6 track. Unused IPv6 blocks don’t prepare an IPv4-only org, and they can hide a proxy or VPN path that drops IPv6.

For current status and timelines, see [Get Ready for IPv6](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_ipv6_ready.htm&release=260&type=5&language=en_US).

- **[Preferred Alternatives to IP Allowlisting](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting_alternatives.htm&release=264.0.0&type=5)**  
    Hyperforce runs on public cloud infrastructure, so IP addresses change often. Mutual TLS, Private Connect, and domain allowlisting stay valid when those addresses change.
- **[Hyperforce IP Ranges to Allow](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_ranges_to_allow.htm&release=264.0.0&type=5)**  
    Download the published Hyperforce IP ranges, allow the full set for your provider, and watch for updates. Salesforce publishes new ranges at least 30 days before they carry traffic.
- **[Email IPs and Authentication for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_email_ips_authentication.htm&release=264.0.0&type=5)**  
    Prefer TLS, SPF, DKIM, and DMARC over an email IP allowlist. Salesforce sends mail from a growing set of addresses; blocking any of them can stop delivery to your users.
- **[IP Addresses to Allow for Government Cloud Plus](https://help.salesforce.com/s/articleView?id=xcloud.hf_gov_cloud_plus_ips.htm&release=264.0.0&type=5)**  
    Allow Government Cloud Plus inbound, email, and outbound API addresses by instance. The commercial Hyperforce JSON file does not apply. Prefer allowing required domains and using My Domain when you can.
- **[IP Allowlisting Common Questions for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting_faq.htm&release=264.0.0&type=5)**  
    Answers to frequent allowlisting questions on Hyperforce.