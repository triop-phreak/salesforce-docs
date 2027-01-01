---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bbca8c3c5c1c9dc978cafcb9768fb3b8413585bd271021db5d26b2b344210c2
title: Strengthen Your Data’s Security with Shield Platform Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce23b43bb81db515822da108da1c49c4c9d0c3470d15eaa329da0763be5dbf3c
description: Shield Platform Encryption gives your data a whole new layer of security while preserving critical platform functionality. You can encrypt sensitive data at rest, not just when transmitted over a network, so your company can confidently comply with privacy policies, regulatory requirements, and contractual obligations for handling private data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Strengthen Your Data’s Security with Shield Platform Encryption

Shield Platform Encryption gives your data a whole new layer of security while preserving critical platform functionality. You can encrypt sensitive data at rest, not just when transmitted over a network, so your company can confidently comply with privacy policies, regulatory requirements, and contractual obligations for handling private data.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Shield Platform Encryption builds on the classic encryption options that Salesforce offers all license holders. Data is encrypted so it’s protected even when other lines of defense are compromised. You can encrypt the entire transactional database. Additionally, you can also opt to encrypt discrete items, such as many standard and custom fields, files, search indexes, and attachments.

Your key material is never saved or shared across orgs. You can choose to have Salesforce generate key material for you, or you can upload your own. By default, Shield Platform Encryption uses a key derivation function (KDF) to derive data encryption keys on demand from a primary secret and your org-specific key material. It then stores that derived data encryption key (DEK) in an encrypted key cache. DEKs are never stored on disk, and your org-specific key material is always wrapped.

You can opt out of key derivation on a key-by-key basis. Or you can store your DEK outside of Salesforce and have either the External Key Management service or the Cache-Only Key Service fetch it on demand from a key service that you control. The DEKs that you provide are always wrapped. No matter how you choose to manage your keys, Shield Platform Encryption secures your key material at every stage of the encryption process.

You can try out Shield Platform Encryption at no charge in Developer Edition orgs. It’s available in sandboxes after it’s provisioned for your production org.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip Whether you’re using Shield Platform Encryption or Classic Encryption, you can track the encryption policy status across your entire org. It’s a simple process with the Security Center app, which can capture many useful security metrics. See [Take Charge of Your Security Goals with Security Center](https://help.salesforce.com/s/articleView?id=xcloud.security_center.htm&type=5&language=en_US).

- **[What You Can Encrypt](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encryptable_data.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption provides key management and encryption options that help you meet compliance and regulatory requirements. It also adds extra protection to data stored at rest. You can opt for Database Encryption that encrypts most data within your transactional database. For more targeted protection and granular key management control, use field-level encryption (FLE) on individual standard and custom fields.
- **[Onboard to Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_to_shield_pe.htm&release=264.0.0&type=5)**  
    There are several situations that can affect onboarding to the different Shield Platform Encryption features. These depend on the encryption policies you have adopted, and whether you already are using one or more Shield Platform Encryption features.
- **[Platform Encryption Q&A](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_platform_encryption_faq.htm&release=264.0.0&type=5)**  
    Here are some frequently asked questions about platform encryption.
- **[How Shield Platform Encryption Works](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_concepts.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption helps you encrypt your data with keys that you manage. It uses two methods to protect your data: key derivation and direct encryption. For field-level encryption and Database Encryption, it uses a derived key composed of a unique tenant secret that you control and a primary secret that Salesforce maintains. For External Key Management (EKM) and databases that support root keys, a root key wraps the data encryption keys (DEKs) that directly encrypt and decrypt your data. You control the root key. Platform Encryption for search indexes, Archive, Backup & Recover Next, and Data 360 support root keys.
- **[Set Up Your Encryption Policy](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encrypt.htm&release=264.0.0&type=5)**  
    An encryption policy is your plan for encrypting data with Shield Platform Encryption. You can choose how you want to implement it. For example, you can encrypt the entire transactional database using Database Encryption. If you want advanced key management, you can use field-level encryption to encrypt individual fields and apply different encryption schemes to those fields. Or you can choose to encrypt other data elements such as files and attachments, data in Chatter, or search indexes. Remember that encryption is not the same thing as field-level security or object-level security. Put those controls in place before you implement your encryption policy.
- **[Filter Encrypted Data with Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_deterministic.htm&release=264.0.0&type=5)**  
    You can filter data that’s protected with Shield Platform Encryption using deterministic encryption. Your users can filter records in reports and list views, even when the underlying fields are encrypted. You can apply case-sensitive deterministic encryption or exact-match case-insensitive deterministic encryption to data on a field-by-field basis.
- **[Key Management and Rotation](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_setup.htm&release=264.0.0&type=5)**  
    With Shield Platform Encryption, you control and rotate the key material used to encrypt your data. You can use Salesforce to generate a tenant secret for you, which is then combined with a primary secret for each release to derive a data encryption key. This derived data encryption key is then used in encryption and decryption functions. You can also use the Bring Your Own Key (BYOK) service to upload your own key material. Or you can store your key material outside of Salesforce. Use the External Key Management Service or the Cache-Only Key Service to fetch your key material on demand.
- **[Shield Platform Encryption Customizations](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_customize.htm&release=264.0.0&type=5)**  
    Some features and settings require adjustment before they work with encrypted data.
- **[Tradeoffs and Limitations of Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations.htm&release=264.0.0&type=5)**  
    A security solution as powerful as Shield Platform Encryption doesn’t come without some tradeoffs. When your data is encrypted, it’s possible that some of your users experience limited functionality, and sometimes certain features aren’t available to them at all. As you design your encryption strategy, consider the impact on your users and your overall business solution.

#### See Also

- [_Learning Map_: Shield Learning Map](https://shieldlearningmap.com)
- [Take Charge of Your Security Goals with Security Center](https://help.salesforce.com/s/articleView?id=xcloud.security_center.htm&type=5&language=en_US)