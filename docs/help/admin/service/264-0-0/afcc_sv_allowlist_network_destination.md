---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bd8917e9bb49bdb844124d665c41dcf140751c690916b7cca28290c35255bff
title: Allowlist Network Destinations for Agentforce Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_allowlist_network_destination.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_allowlist_network_destination.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a55b743d9813ff6609c0b5e2d3a500aa7677daa29e232ac7e84369c7a9637dba
description: Allowlist the call-signaling and media-relay destinations and open the required ports so reps behind a firewall, proxy, or VPN can make and receive calls.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Allowlist Network Destinations for Agentforce Contact Center

Allowlist the call-signaling and media-relay destinations and open the required ports so reps behind a firewall, proxy, or VPN can make and receive calls.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Confirm the Salesforce region your org uses for Agentforce Contact Center Voice, and confirm with your network or firewall team that they can update outbound and inbound allow rules. For the reasoning behind these rules, see [Network Requirements for Agentforce Contact Center Voice](https://help.salesforce.com/s/articleView?id=service.afcc_sv_network_reqs.htm&release=264.0.0&type=5 "Agentforce Contact Center Voice sends call audio over a relay connection with no fallback path. A restrictive firewall, proxy, or VPN can block the audio path and cause error E-1002.").

These steps resolve and prevent error E-1002, which occurs when a restrictive network blocks the voice audio path. Complete every step for each region your org uses.

1. Identify the Salesforce region your org uses for Agentforce Contact Center Voice. United States orgs must allowlist both U.S. endpoint sets. If your endpoint set isn't listed, contact Salesforce Support for the applicable endpoints.
2. Allowlist the call-signaling hostname for each endpoint set in your region, by fully qualified domain name (FQDN). Don't pin these hostnames to a fixed IP address. Their IP addresses change automatically.
    
    Call-Signaling Hostnames (United States)  
    | Endpoint Set | Hostname (FQDN) |
    | --- | --- |
    | Americas — US Endpoint Set 1 | gateway.webrtc.thb01.uengage1.sfdc-yfeipo.salesforce-ccaas.com |
    | Americas — US Endpoint Set 2 | gateway.webrtc.thb01.uengage1.sfdc-lywfpd.salesforce-ccaas.com |
    | Americas — Canada | gateway.webrtc.thb01.uengage1.sfdc-58ktaz.salesforce-ccaas.com |
    | Europe — Frankfurt | gateway.webrtc.thb01.uengage1.sfdc-yzvdd4.salesforce-ccaas.com |
    | Europe — London | gateway.webrtc.thb01.uengage1.sfdc-5pakla.salesforce-ccaas.com |
    | Australia — Sydney | gateway.webrtc.thb01.uengage1.sfdc-vwfla6.salesforce-ccaas.com |
3. Allowlist the media-relay IP addresses and hostname for each endpoint set. Allowlist all four IP addresses. Each endpoint set's media relay uses two static IP addresses, and calls fail intermittently when your network allows only one.
    
    Media-Relay Destinations (United States)   
    | Endpoint Set | Hostname (Reference Only) | IP Addresses (Allowlist These) |
    | --- | --- | --- |
    | Americas — US Endpoint Set 1 | aec3a52bd9dd98a81.awsglobalaccelerator.com | 15.197.88.2, 166.117.93.103 |
    | Americas — US Endpoint Set 2 | a2f4bbf1c48de2690.awsglobalaccelerator.com | 166.117.15.73, 35.71.149.154 |
    | Americas — Canada | aed4427e6e6d51cbb.awsglobalaccelerator.com | 166.117.14.9, 166.117.250.150 |
    | Europe — Frankfurt | a6631de584af5d2b9.awsglobalaccelerator.com | 166.117.228.20, 75.2.59.17 |
    | Europe — London | a047481e9761e70bc.awsglobalaccelerator.com | 3.33.135.180, 166.117.2.54 |
    | Australia — Sydney | a9b76aa2db00f919f.awsglobalaccelerator.com | 166.117.253.56, 166.117.95.176 |
4. Open the ports that Agentforce Contact Center Voice uses for signaling and audio. Confirm that outbound UDP port 3478 is open first. It's the port that a restrictive firewall blocks most often.
    
    Required Ports    
    | Ports | Transport | Direction | Purpose |
    | --- | --- | --- | --- |
    | 443 | TCP/TLS | Outbound | Browser voice client signaling and encrypted media relay |
    | 5061 | TCP/TLS | Outbound/Inbound | Encrypted voice call signaling |
    | 3478 | UDP | Outbound | Audio/media relay |
    | 1024–65280 (dynamic) | UDP | Outbound/Inbound | Audio streams |
5. Turn off proxy authentication and SSL or deep-packet inspection for traffic to these destinations. Intercepting or decrypting this traffic in transit causes call failures.
6. To confirm that error E-1002 no longer occurs, make a test call from a workstation on the corporate network.

## Troubleshoot Remaining E-1002 Errors

If error E-1002 continues after you allowlist the destinations and ports, match the symptom to a likely cause and action.

  
| Symptom | Likely Cause | Action |
| --- | --- | --- |
| E-1002 on the corporate network only; calls work on a personal device or off-VPN. | A firewall or proxy is blocking the media path. | Allowlist the media IP addresses and open outbound UDP port 3478. |
| Calls work at low volume but fail as volume increases. | Only one of the two media IP addresses for the endpoint set is allowed. | Allowlist all media IP addresses for your region. |
| Failed to gather relay candidates within 5 seconds or THUNDERBIRD\_CONNECTOR\_ERROR appears in the browser console. | The media path is blocked, or traffic is being SSL-inspected. | Confirm that no proxy authentication or SSL inspection applies, and open outbound UDP port 3478 to the media IP addresses. |

After allowlisting, monitor call volume for a few days. Calls that fail only under higher volume usually mean a media IP address is still blocked.