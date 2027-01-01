---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6b2e79ffdd0cc1f80090a5cfc22272ef6c0039934d4a22b299e170bdb8f217f
title: Cipher Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_byocarrier_ciphers.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_byocarrier_ciphers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50bcb7b7630b0bd6cd702ec3ccb30e1a940ec9d7ecacbe6b3a6a1aa40839856e
description: Configure the SBC to support at least one cipher that Salesforce offers for signaling and media. Use TLS 1.3, or TLS 1.2 with ECDHE and AES-GCM.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Cipher Requirements

Configure the SBC to support at least one cipher that Salesforce offers for signaling and media. Use TLS 1.3, or TLS 1.2 with ECDHE and AES-GCM.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

**Signaling (TLS)**

 
| Cipher Suites for TLS 1.3 | Cipher Suites for TLS 1.2 |
| --- | --- |
| TLS\_AES\_256\_GCM\_SHA384 | TLS\_ECDHE\_ECDSA\_WITH\_AES\_256\_GCM\_SHA384 |
| TLS\_CHACHA20\_POLY1305\_SHA256 | TLS\_ECDHE\_ECDSA\_WITH\_AES\_128\_GCM\_SHA256 |
| TLS\_AES\_128\_GCM\_SHA256 | TLS\_ECDHE\_ECDSA\_WITH\_CHACHA20\_POLY1305\_SHA256 |
| TLS\_AES\_128\_CCM\_SHA256 | TLS\_ECDHE\_RSA\_WITH\_AES\_256\_GCM\_SHA384 |
|   | TLS\_ECDHE\_RSA\_WITH\_AES\_128\_GCM\_SHA256 |
|   | TLS\_ECDHE\_RSA\_WITH\_CHACHA20\_POLY1305\_SHA256 |

Supported named groups: x25519, secp256r1, x448, secp521r1, secp384r1, ffdhe2048–ffdhe8192.

**Media (SRTP)**

Offer SRTP (RTP/SAVP) with one of these crypto suites:

- AEAD\_AES\_256\_GCM
- AES\_256\_CM\_HMAC\_SHA1\_80
- AES\_CM\_128\_HMAC\_SHA1\_80

Don't send an SRTP Master Key Identifier (MKI).