---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02570037c3275c60847e90c897b65fd4abb749980f749231500946a47f39be19
title: Post-Quantum Cryptography (PQC) Support in eCDN
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ecdn_post_quantum_cryptography.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_post_quantum_cryptography.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfb4037d7aa693d6100da69a8d24a0be64ed2f158bf9d36310ce4a6afac7ae38
description: eCDN supports hybrid post-quantum key agreement (X25519MLKEM768) on every TLS 1.3 connection. Turn on TLS 1.3 for the zone. No separate license or setting is required.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Post-Quantum Cryptography (PQC) Support in eCDN

eCDN supports hybrid post-quantum key agreement (X25519MLKEM768) on every TLS 1.3 connection. Turn on TLS 1.3 for the zone. No separate license or setting is required.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Post-quantum cryptography (PQC) protects encrypted traffic against harvest-now, decrypt-later attacks. In these attacks, data captured today is decrypted later by a future quantum computer.

B2C Commerce embedded CDN (eCDN) runs on Cloudflare's network. Cloudflare supports hybrid post-quantum key agreement (X25519MLKEM768) on every TLS 1.3 connection. Hybrid key agreement combines the classical X25519 algorithm with ML-KEM (NIST FIPS 203). The connection stays secure if either algorithm holds.

You don't need a separate license or feature toggle. You only need TLS 1.3 enabled on your zone. Every customer can change this setting in Business Manager, on the **Crypto** tab, under SSL/TLS Settings.

## What's Covered

This topic covers shopper, stacked content delivery network (CDN), and SCAPI connections to eCDN.

  
| Connection | PQC status | Your action |
| --- | --- | --- |
| Shopper's browser or app to eCDN | Supported on TLS 1.3 when the client also supports PQC | Enable TLS 1.3 on the zone |
| Third-party CDN (stacked) to eCDN | Supported on TLS 1.3 when the third-party CDN offers PQC to its origin | Enable TLS 1.3 on the zone, and enable PQC-to-origin on the third-party CDN |
| Your applications to the SCAPI zone (Commerce API) | TLS settings are managed by Salesforce and aren't self-service today | None in Business Manager today. Contact Salesforce Customer Support for PQC requirements |

A connection is post-quantum protected only when both sides support it. Current versions of major browsers (Chrome, Edge, Firefox, and others) offer X25519MLKEM768 by default. If a client doesn't support it, the connection falls back to classical TLS 1.3 key agreement automatically, so no errors or outages occur.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note All traffic to B2C Commerce origins enters through eCDN. Origins aren't reachable directly from the internet. That connection runs inside Salesforce-managed infrastructure and needs no action from you.

## Requirements

- TLS 1.3 is enabled on the eCDN zone. PQC key agreement is available only on TLS 1.3. TLS 1.2 connections always use classical key agreement.
- The client is PQC-capable. For a shopper, that's a current browser. For a stacked setup, that's a third-party CDN with PQC-to-origin turned on.

## Enable TLS 1.3

The TLS 1.3 setting is on the **Crypto** tab of Embedded CDN Settings and is available to all customers. For screenshots of this screen, see [Configure Crypto Settings for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_crypto_settings.htm&release=264.0.0&type=5 "Configure SSL/TLS and cryptography settings for a B2C Commerce eCDN zone, including Transport Layer Security (TLS) version, hybrid post-quantum key agreement, and HTTP Strict Transport Security (HSTS), using the Configure Zone screen in Business Manager.").

1. In Business Manager, go to **Administration** | **Sites** | **Embedded CDN Settings**.
2. Locate the zone, and select **Configure Zone**.
3. Open the **Crypto** tab.
4. Under SSL/TLS Settings, turn on **Enable TLS 1.3**.

The change typically takes effect within a few minutes. Turning on TLS 1.3 doesn't affect clients that only support TLS 1.2. They continue to connect with TLS 1.2.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_tip.png)

Tip Make TLS changes outside peak trading periods, as with any edge configuration change.

## SCAPI Zones

The TLS 1.3 setting applies to your storefront zones. SCAPI zones, which serve Salesforce Commerce API (SCAPI) traffic, are managed by Salesforce, and their TLS settings can't be changed in Business Manager today. SCAPI traffic is API traffic from your applications and requires authentication. If you have a PQC requirement for SCAPI traffic, contact Salesforce Customer Support. See [SCAPI Zone Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&release=264.0.0&type=5 "A SCAPI zone is the Salesforce-managed eCDN zone that fronts Salesforce Commerce API (SCAPI) traffic. Starting with B2C Commerce 26.10, the Production instance includes a subset of eCDN security controls and analytics for this zone in Business Manager and the CDN API, with no support case required.").

## Third-Party CDN in Front of eCDN

When a CDN such as Akamai or Fastly sits in front of eCDN, eCDN is that CDN's origin. To protect the whole path:

1. Enable TLS 1.3 on the eCDN zone.
2. In the third-party CDN, enable its PQC-to-origin setting for the eCDN origin. For example, Akamai calls this **PQC to Origin** in Property Manager. Your CDN provider owns this setting.
3. Make sure the third-party CDN sends server name indication (SNI) for the eCDN hostname and doesn't downgrade HTTPS to HTTP.
4. Allow time for the CDN's existing persistent connections to recycle.

Other origins configured in the third-party CDN, such as tagging or analytics servers, are separate from eCDN. Check them with their owners.

## Verify PQC Is in Use

In a browser (Chrome or Edge), open DevTools, go to the Security tab, and look at the connection details. The key exchange shows X25519MLKEM768.

From the command line, with OpenSSL 3.5 or later, run this command. Replace `www.example.com` with your hostname.

```
openssl s_client -connect www.example.com:443 -servername www.example.com -groups X25519MLKEM768 -tls1_3
```

Look for `Negotiated TLS1.3 group: X25519MLKEM768`.

For a stacked CDN, ask your CDN provider to run the same test against the eCDN origin hostname.

If you use eCDN Logpush, include the `ClientTLSKeyExchangeGroup` field in your `http_requests` job. Requests that used post-quantum key agreement show `X25519MLKEM768`. See [Logpush and Logpull for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_logs.htm&release=264.0.0&type=5 "Stream B2C Commerce eCDN request, security, and Page Shield logs to your own storage or observability platform (Amazon S3, Google Cloud Storage, Azure Blob Storage, Datadog, or Splunk), or download recent logs on demand, all from the Logs tab on the Configure Zone screen in Business Manager.").

## Limitations

- eCDN certificates use classical signatures (RSA or ECDSA). Post-quantum certificates, for example ML-DSA, aren't supported for shopper connections.
- TLS 1.2 clients don't get PQC protection.
- TLS settings for SCAPI zones can't be changed in Business Manager today. See SCAPI Zones above.

## Frequently Asked Questions

Q: Does enabling TLS 1.3 break older clients?

A: No. Clients that don't support TLS 1.3 continue to use TLS 1.2.

Q: Do I need to buy or enable a PQC feature?

A: No. PQC key agreement is included with TLS 1.3 on eCDN.

Q: What is Salesforce's PQC roadmap for eCDN?

A: eCDN benefits from Cloudflare's post-quantum program. Contact your account team for Salesforce-specific roadmap questions.

## Related Information

- [Post-quantum cryptography](https://developers.cloudflare.com/ssl/post-quantum-cryptography/) in the Cloudflare documentation
- [Protect traffic with post-quantum encryption](https://developers.cloudflare.com/use-cases/solutions/protect-traffic-post-quantum-encryption/) in the Cloudflare documentation

#### See Also

- [Configure Crypto Settings for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_crypto_settings.htm&release=264.0.0&type=5 "Configure SSL/TLS and cryptography settings for a B2C Commerce eCDN zone, including Transport Layer Security (TLS) version, hybrid post-quantum key agreement, and HTTP Strict Transport Security (HSTS), using the Configure Zone screen in Business Manager.")