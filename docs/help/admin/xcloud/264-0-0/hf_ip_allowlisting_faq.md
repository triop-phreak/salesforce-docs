---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd95ea4d18e8ee6c72fe99f94a366a8b3f09e9d6d02706ddedcf5cfd78edc1e6
title: IP Allowlisting Common Questions for Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_ip_allowlisting_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc94cd263817c6218754f8e59bfc5d86fe5c1f845639b749af40e88976b50725
description: Answers to frequent allowlisting questions on Hyperforce.
products:
  - Cross Cloud
release: "264"
---
# IP Allowlisting Common Questions for Hyperforce

Answers to frequent allowlisting questions on Hyperforce.

For the JSON file and change notifications, see [Hyperforce IP Ranges to Allow](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_ranges_to_allow.htm&release=264.0.0&type=5 "Download the published Hyperforce IP ranges, allow the full set for your provider, and watch for updates. Salesforce publishes new ranges at least 30 days before they carry traffic."). For mTLS, Private Connect, and domain allowlisting, see [Preferred Alternatives to IP Allowlisting](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting_alternatives.htm&release=264.0.0&type=5 "Hyperforce runs on public cloud infrastructure, so IP addresses change often. Mutual TLS, Private Connect, and domain allowlisting stay valid when those addresses change.").

 
| Common Questions | Answers |
| --- | --- |
| Why do I see different IP addresses when I ping Salesforce from different locations? | That’s expected if your org uses the Salesforce Edge Network. Edge uses Anycast DNS to send each request to the nearest point of presence. The address you see depends on where you are, and it can change. Don’t try to fix that with a one-region inbound allowlist. Use domain allowlisting or mutual TLS for Edge-routed traffic. |
| Do I allowlist IPs for Salesforce Edge Network traffic? | Not for browser and other inbound front-door traffic. Allow Salesforce domains on port 443, or use mutual TLS. The Hyperforce JSON ranges are still what you need for server-to-server traffic: API integrations, Named Credentials, Apex callouts, webhooks, and middleware that doesn’t go through Edge. |
| Can I allow only the ranges for my country or region? | No. Incoming traffic to a Hyperforce org can arrive from any Salesforce Edge location. If you allow only one country or region, you block users and integrations elsewhere. Allow the full published set for your provider. |
| Do I update my allowlist every time Salesforce publishes new ranges? | Yes, if you maintain an IP allowlist. Salesforce adds and changes addresses in the JSON file at least 30 days before those addresses carry traffic. Compare the file’s publication date to your last saved copy, then apply the delta. |
| A Named Credential or Apex callout started failing. What do I check? | Outbound Salesforce addresses can change. If the system you call filters by IP, give that system’s admin the current outbound ranges from the JSON file. Timeouts and 403 errors are common when the receiving allowlist is stale. |
| Connectivity works in the office but fails on VPN or for remote users. | A proxy or VPN often drops IPv6 while the office path is still IPv4-only. Don’t add IPv6 blocks unless Salesforce has told you that your org is on the IPv6 track. If you are on that track, confirm that the firewall, proxy, and VPN actually forward IPv6 — many enterprise proxies are IPv4-only and drop IPv6 with no error. |
| My company requires IP allowlisting. What do I do? | Download the full Hyperforce JSON file, inbound and outbound. Automate refresh (weekly, or when the publication date changes). Layer mutual TLS on top when you can — it doesn’t replace a required allowlist, but it doesn’t go stale when addresses change. |