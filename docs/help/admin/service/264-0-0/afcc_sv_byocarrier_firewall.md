---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2c40f20e303bc5f45945c82183bb83f6aa03bb8c6479ed45d9f0161441ec641
title: Firewall Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_byocarrier_firewall.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_byocarrier_firewall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aa3f350efc4cdad0c2e67d64095f34584752bd53850bc1f6764dbf3fd3153bf
description: A list of the IP addresses and ports to allow through your firewall for Bring Your Own Carrier trunks. Use it to configure your allowlist correctly from the start, including the failover VPOP, so you can avoid dropped calls and one-way audio.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Firewall Requirements

A list of the IP addresses and ports to allow through your firewall for Bring Your Own Carrier trunks. Use it to configure your allowlist correctly from the start, including the failover VPOP, so you can avoid dropped calls and one-way audio.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- Allowlist [these network destinations](https://help.salesforce.com/s/articleView?id=service.afcc_sv_allowlist_network_destination.htm&release=264.0.0&type=5 "Allowlist the call-signaling and media-relay destinations and open the required ports so reps behind a firewall, proxy, or VPN can make and receive calls.").
- Add all signaling and media IP addresses listed for your media region to your firewall allowlist.
- UDP Port Ranges - 1024–65148 for media traffic.

  
| Traffic | Protocol / Port | Details |
| --- | --- | --- |
| SIP signaling | TCP 5061 (TLS) | Connect to the inbound SIP FQDN generated on the trunk. |
| Media | UDP (SRTP), 1024–65148 | Media uses different IP addresses from signaling. See the media IP address per VPOP in the following table. |

  
| VPOP | Signaling IP Addresses | Media IP Address |
| --- | --- | --- |
| US West 2 PDX | 54.70.135.241, 54.214.182.211, 52.13.186.208 | 35.166.136.58 |
| US East 1 IAD | 100.29.221.210, 32.198.163.126, 44.198.226.199 | 54.91.91.104 |
| EU Central 1 FRA | 3.78.211.53, 3.79.79.189, 3.79.215.71 | 18.196.180.198 |
| EU West 2 LHR | 16.61.55.106, 18.170.183.217, 16.61.93.136 | 35.178.214.196 |
| AP Southeast 2 - SYD | 141.163.193.123, 141.163.193.107, 141.163.193.105 | 141.163.193.126 |

Calls can fail over to the paired VPOP (US West 2 PDX with US East 1 IAD, EU Central 1 FRA with EU West 2 LHR). Allow the IP addresses for both VPOPs in your pair.