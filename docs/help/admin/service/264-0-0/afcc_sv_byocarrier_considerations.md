---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0c8b62d52a9a48b1d538e2a6bb089babcc0cc7aaca8b21e2bb6b6284a0cf4bc
title: Considerations for Bring Your Own Carrier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_byocarrier_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_byocarrier_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21259f95d901887c5ff80cc84623dd7ac9017cc03fbf7ce3e3e63113de494cb2
description: A list of technical and network requirements your carrier must meet for Bring Your Own Carrier trunks to interoperate reliably with Salesforce. Use it to configure signaling, encryption, and call-routing settings correctly from the start, so you can avoid dropped calls, failed connections, and misidentified tenants before they become support issues.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations for Bring Your Own Carrier

A list of technical and network requirements your carrier must meet for Bring Your Own Carrier trunks to interoperate reliably with Salesforce. Use it to configure signaling, encryption, and call-routing settings correctly from the start, so you can avoid dropped calls, failed connections, and misidentified tenants before they become support issues.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Bring Your Own Carrier (BYOC) is built entirely on mature standards with these interoperability requirements:

- **Signaling**: SIP (RFC 3261). All SIP signaling must use TLS 1.2 or TLS 1.3. The system doesn't support unencrypted TCP, UDP, IPsec, or mutual TLS (mTLS).
- **Media Encryption**: All media should be encrypted over SRTP.
- **Supported Codecs**: G.711 (PCMU and PCMA)
- **Number Format**: Normalize all numbers to the +E.164 format.
- **DTMF Method**: For IVR compatibility, the system supports RFC 2833/4733 (out-of-band).
- **Packetization**: Standard 20 ms to ensure consistent audio sample processing.
- **SIP Session Timers**: Requires RFC 4028 support to prevent hung calls or "ghost" sessions.
- **Tenant Identification**: All calls received over a managed trunk (optional for custom trunk) should include the Salesforce orgId in the X-Salesforce-Org-Id SIP INVITE header to identify the Salesforce tenant associated with the call.

- **[Certificate Requirements](https://help.salesforce.com/s/articleView?id=service.afcc_sv_byocarrier_certificates.htm&release=264.0.0&type=5)**  
    Use a valid X.509 certificate signed by a supported public certificate authority (CA). Private CA and self-signed certificates aren't supported.
- **[Cipher Requirements](https://help.salesforce.com/s/articleView?id=service.afcc_sv_byocarrier_ciphers.htm&release=264.0.0&type=5)**  
    Configure the SBC to support at least one cipher that Salesforce offers for signaling and media. Use TLS 1.3, or TLS 1.2 with ECDHE and AES-GCM.
- **[Firewall Requirements](https://help.salesforce.com/s/articleView?id=service.afcc_sv_byocarrier_firewall.htm&release=264.0.0&type=5)**  
    A list of the IP addresses and ports to allow through your firewall for Bring Your Own Carrier trunks. Use it to configure your allowlist correctly from the start, including the failover VPOP, so you can avoid dropped calls and one-way audio.