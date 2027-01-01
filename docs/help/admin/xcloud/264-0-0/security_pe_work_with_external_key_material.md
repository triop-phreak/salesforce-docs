---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 682e008b1baa209004e3a7795b34c83425053e6d2bcb5f5672b1ad16c641d4ea
title: Work with External Key Material
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_work_with_external_key_material.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_work_with_external_key_material.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32631e96367ac6e1934a05c53df086d7ea46c1425a6e803c76e2e5726d5b6be6
description: "So you can maintain more complete control over your key material, Salesforce offers you three options: BYOK (Bring Your Own Key), EKM (External Key Management), and the Cache-Only key service."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Work with External Key Material

So you can maintain more complete control over your key material, Salesforce offers you three options: BYOK (Bring Your Own Key), EKM (External Key Management), and the Cache-Only key service.

- **[Bring Your Own Key (BYOK)](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_setup.htm&release=264.0.0&type=5)**  
    When you supply your own key material, you take direct control over encryption keys in a way that helps you address compliance and regulatory requirements. You retain all the benefits built into Salesforce Shield Platform Encryption. You can upload your own customer-supplied keys for most data stores that Shield Platform Encryption supports. Depending on the feature, BYOK supports tenant secrets, data encryption keys (DEKs), and root keys.
- **[External Key Management](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_overview.htm&release=264.0.0&type=5)**  
    Shield External Key Management (EKM) connects your Salesforce implementation to your key material in an external key management service (KMS). Shield Platform Encryption then uses that key material to encrypt and decrypt your Salesforce data. EKM fetches your keys on demand from the external KMS over a secure channel.
- **[Cache-Only Key Service](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption’s Cache-Only Key Service addresses a unique need for non-persisted key material. You can store your key material outside of Salesforce in any key repository or service that you control and have the Cache-Only Key Service fetch your key on demand from that key service. Your key service transmits your key over a secure channel that you configure, and the Cache-Only Key Service uses your key for immediate encrypt and decrypt operations. Salesforce doesn’t retain or persist your cache-only keys in any system of record or backups. You can revoke key material at any time.
- **[Configure Your Cache-Only Key Callout Connection](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_callout.htm&release=264.0.0&type=5)**  
    Use a named credential to specify the endpoint for your callout, and identify the key that you want to fetch from your endpoint.

#### See Also

- [Work with Salesforce Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_key_admin_creating.htm&release=264.0.0&type=5 "With Shield Platform Encryption, you can generate unique tenant secrets, root keys, and DEKs. You can also generate key material using your own external resources. In either case, you manage your own key material: you can rotate it, archive it, and designate other users to share responsibility for it.")
- [Cache-Only Key Service](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache.htm&release=264.0.0&type=5 "Shield Platform Encryption’s Cache-Only Key Service addresses a unique need for non-persisted key material. You can store your key material outside of Salesforce in any key repository or service that you control and have the Cache-Only Key Service fetch your key on demand from that key service. Your key service transmits your key over a secure channel that you configure, and the Cache-Only Key Service uses your key for immediate encrypt and decrypt operations. Salesforce doesn’t retain or persist your cache-only keys in any system of record or backups. You can revoke key material at any time.")