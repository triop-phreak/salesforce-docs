---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caf5271eefe32369ad8554145fac85ea02da5d8d67202794249e67b16561e825
title: Certificate Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_byocarrier_certificates.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_byocarrier_certificates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4f7692e6cd528a508c155f4ae74b2dde4242115d26dfa7bf84aed0ab2882774
description: Use a valid X.509 certificate signed by a supported public certificate authority (CA). Private CA and self-signed certificates aren't supported.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Certificate Requirements

Use a valid X.509 certificate signed by a supported public certificate authority (CA). Private CA and self-signed certificates aren't supported.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

**TLS Handshake by Call Direction**

   
| Call Direction | TLS Client | TLS Server | Certificate Validation |
| --- | --- | --- | --- |
| Inbound (Carrier to Salesforce) | Carrier SBC | Salesforce (TCP 5061) | The SBC validates the Salesforce server certificate against DigiCert Global Root G2. Salesforce doesn't request or validate an SBC client certificate. |
| Outbound (Salesforce to carrier) | Salesforce | Carrier SBC | Salesforce validates the SBC server certificate chain against the supported public root certificates. |

**Inbound TLS Requirements**

The SBC must meet these requirements:

- Connect to the inbound SIP FQDN generated on the trunk for the selected media region, not the IP address. The Salesforce certificate SAN includes this FQDN.
- Trust the DigiCert Global Root G2 root certificate. Don't pin the leaf certificate or any intermediate certificate.
- Optionally, trust DigiCert Global Root G3.

Salesforce presents an X.509 certificate issued by DigiCert Global G2 TLS RSA SHA256 2020 CA1.

    
| Root | Download | Serial | SHA-1 | SHA-256 |
| --- | --- | --- | --- | --- |
| DigiCert Global Root G2 | PEM · DER | 03:3A:F1:E6:A7:11:A9:A0:BB:28:64:B1:1D:09:FA:E5 | DF:3C:24:F9:BF:D6:66:76:1B:26:80:73:FE:06:D1:CC:8D:4F:82:A4 | CB:3C:CB:B7:60:31:E5:E0:13:8F:8D:D3:9A:23:F9:DE:47:FF:C3:5E:43:C1:14:4C:EA:27:D4:6A:5A:B1:CB:5F |

**Outbound TLS Requirements**

The SBC certificate must meet these requirements:

- Present the complete certificate chain, including the leaf and all intermediate certificates. Salesforce doesn't retrieve missing intermediates.
- Serve the publicly signed certificate as the default certificate on the TLS port. Salesforce doesn't send Server Name Indication (SNI).
- Include the SBC FQDN configured on the trunk in the Common Name (CN) or Subject Alternative Name (SAN). Wildcard certificates are supported.
- Include TLS Web Server Authentication if the certificate has Extended Key Usage (EKU). Certificates with only Client Authentication are rejected.
- Use an RSA key of at least 2048 bits or an ECC key of at least 224 bits. SHA-1 signed certificates are rejected.
- Be within the validity period and not revoked.
- Don't request a client certificate from Salesforce.

**Supported Certificate Authorities**

Salesforce trusts only the root certificates listed in this section. Legacy GeoTrust, Thawte, Symantec, and VeriSign roots aren't trusted.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">ACCV</td><td class="slds-cell-wrap" style="vertical-align:top;">DigiCert</td><td class="slds-cell-wrap" style="vertical-align:top;">Let's Encrypt (ISRG)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Actalis</td><td class="slds-cell-wrap" style="vertical-align:top;">Disig</td><td class="slds-cell-wrap" style="vertical-align:top;">Microsec</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agence Nationale de Certification Electronique</td><td class="slds-cell-wrap" style="vertical-align:top;">e-commerce monitoring GmbH</td><td class="slds-cell-wrap" style="vertical-align:top;">Microsoft</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Amazon Trust Services</td><td class="slds-cell-wrap" style="vertical-align:top;">eMudhra / emSign</td><td class="slds-cell-wrap" style="vertical-align:top;">NAVER</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">ANF Autoridad de Certificación</td><td class="slds-cell-wrap" style="vertical-align:top;">Entrust</td><td class="slds-cell-wrap" style="vertical-align:top;">NetLock</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Atos</td><td class="slds-cell-wrap" style="vertical-align:top;">Entrust (AffirmTrust)</td><td class="slds-cell-wrap" style="vertical-align:top;">QuoVadis (DigiCert)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">BEIJING CERTIFICATE AUTHORITY</td><td class="slds-cell-wrap" style="vertical-align:top;">Firmaprofesional</td><td class="slds-cell-wrap" style="vertical-align:top;">SECOM Trust Systems</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Buypass</td><td class="slds-cell-wrap" style="vertical-align:top;">FNMT-RCM</td><td class="slds-cell-wrap" style="vertical-align:top;">Sectigo / Comodo / USERTrust</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Certainly (Fastly)</td><td class="slds-cell-wrap" style="vertical-align:top;">GlobalSign</td><td class="slds-cell-wrap" style="vertical-align:top;">SSL.com</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Certigna (Dhimyotis)</td><td class="slds-cell-wrap" style="vertical-align:top;">GoDaddy / Starfield</td><td class="slds-cell-wrap" style="vertical-align:top;">SwissSign</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">certSIGN</td><td class="slds-cell-wrap" style="vertical-align:top;">Google Trust Services</td><td class="slds-cell-wrap" style="vertical-align:top;">Telia</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Certum (Asseco)</td><td class="slds-cell-wrap" style="vertical-align:top;">GUANG DONG CERTIFICATE AUTHORITY</td><td class="slds-cell-wrap" style="vertical-align:top;">TrustAsia</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">China Financial Certification Authority</td><td class="slds-cell-wrap" style="vertical-align:top;">HARICA</td><td class="slds-cell-wrap" style="vertical-align:top;">Trustwave / SecureTrust</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Chunghwa Telecom</td><td class="slds-cell-wrap" style="vertical-align:top;">Hongkong Post</td><td class="slds-cell-wrap" style="vertical-align:top;">TUBITAK</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">CommScope</td><td class="slds-cell-wrap" style="vertical-align:top;">IdenTrust</td><td class="slds-cell-wrap" style="vertical-align:top;">TWCA</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Cybertrust Japan</td><td class="slds-cell-wrap" style="vertical-align:top;">iTrusChina</td><td class="slds-cell-wrap" style="vertical-align:top;">UniTrust</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">D-Trust</td><td class="slds-cell-wrap" style="vertical-align:top;">IZENPE</td><td class="slds-cell-wrap" style="vertical-align:top;">WISeKey / OISTE</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Deutsche Telekom / T-Systems</td><td class="slds-cell-wrap" style="vertical-align:top;">Krajowa Izba Rozliczeniowa</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

****Supported Public Root Certificates****

Salesforce trusts only the public root certificates in [this list](https://help.salesforce.com/s/articleView?id=service.afcc_sv_byocarrier_root_certificates.htm&release=264.0.0&type=5 "The public root certificates that Salesforce trusts for Bring Your Own Carrier TLS connections.") when it validates your carrier's SBC certificate chain. Use this list to confirm that the certificate authority (CA) that signed your certificate is supported.

- **[Supported Public Root Certificates](https://help.salesforce.com/s/articleView?id=service.afcc_sv_byocarrier_root_certificates.htm&release=264.0.0&type=5)**  
    The public root certificates that Salesforce trusts for Bring Your Own Carrier TLS connections.