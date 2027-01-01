---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33cd487ac4cebfc4e2a5f61c80c50d37adc5ba69f6ffe0a074734021df99cbdb
title: Bring Your Own Key to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_260_security_pe_dc_byok.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_260_security_pe_dc_byok.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 346cd487813d040b34f5b48aecef0834078aa4ab5bb855b6b270b61a5348e493
description: Platform Encryption for Data 360 customers can now make use of the Bring Your Own Key (BYOK) feature of Shield Platform Encryption. When you supply your own root key, you get the benefits built into Salesforce Shield Platform Encryption, plus the extra assurance that comes from exclusively managing your own key material. For Data 360, BYOK supports root keys only. Data 360 then manages all DEK creation and wrapping using the root key. To be compatible with Salesforce BYOK, use a PKCS#8 encrypted, Base64 encoded 4096 RSA key pair with appropriate headers and footers.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Bring Your Own Key to Data 360

Platform Encryption for Data 360 customers can now make use of the Bring Your Own Key (BYOK) feature of Shield Platform Encryption. When you supply your own root key, you get the benefits built into Salesforce Shield Platform Encryption, plus the extra assurance that comes from exclusively managing your own key material. For Data 360, BYOK supports root keys only. Data 360 then manages all DEK creation and wrapping using the root key. To be compatible with Salesforce BYOK, use a PKCS#8 encrypted, Base64 encoded 4096 RSA key pair with appropriate headers and footers.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all environments) in Enterprise, Performance, Unlimited, and Developer editions that have Data 360 enabled.