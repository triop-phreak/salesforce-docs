---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 505845acc679d660a2e5359882218c15a842ceab3dbabda7f5843a02aa2ce31b
title: How Shield Platform Encryption Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43575427ba159ddb3288ab1f212126cb9b254d9451eed12137728e7bdd0af263
description: "Shield Platform Encryption helps you encrypt your data with keys that you manage. It uses two methods to protect your data: key derivation and direct encryption. For field-level encryption and Database Encryption, it uses a derived key composed of a unique tenant secret that you control and a primary secret that Salesforce maintains. For External Key Management (EKM) and databases that support root keys, a root key wraps the data encryption keys (DEKs) that directly encrypt and decrypt your data. You control the root key. Platform Encryption for search indexes, Archive, Backup & Recover Next, and Data 360 support root keys."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# How Shield Platform Encryption Works

Shield Platform Encryption helps you encrypt your data with keys that you manage. It uses two methods to protect your data: key derivation and direct encryption. For field-level encryption and Database Encryption, it uses a derived key composed of a unique tenant secret that you control and a primary secret that Salesforce maintains. For External Key Management (EKM) and databases that support root keys, a root key wraps the data encryption keys (DEKs) that directly encrypt and decrypt your data. You control the root key. Platform Encryption for search indexes, Archive, Backup & Recover Next, and Data 360 support root keys.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

Encrypting fields and files and attachments doesn’t affect your org’s storage limits.

Your tenant secrets and root keys are always under your control. You can also supply your own key material through BYOK, EKM, or Cache-Only Keys. Salesforce only uses the DEKs that were provided or that we derived to encrypt your data. We use them again to decrypt data when your authorized users need it.

- **[Shield Platform Encryption Terminology](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_definitions.htm&release=264.0.0&type=5)**  
    Encryption has its own specialized vocabulary. To get the most out of your Shield Platform Encryption features, it’s a good idea to familiarize yourself with key terminology.
- **[Components Involved in Deriving Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_components.htm&release=264.0.0&type=5)**  
    Encryption keys are derived with a combination of hardware security modules (HSMs) and key derivation servers.
- **[Differences Between Classic Encryption and Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption offers two paths toward encrypting data: Field-Level Encryption and Database Encryption. Both offer control over key material and encrypt a broader range of data than Classic Encryption. Each Shield Platform Encryption option offers different data coverage, key management options, and support for functionality such as filtering and sorting. Use the comparison table in this article to help you decide which option best meets your encryption requirements.
- **[How Key Material Is Stored](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_how_key_material_is_stored.htm&release=264.0.0&type=5)**  
    The critical components of the Security Platform Encryption architecture—the KDF secrets, KDF salt, wrapping keys, and DEKs—are secured using a tiered structure that incorporates wrapped keys, signing, and key derivation.
- **[Behind the Scenes: The Shield Platform Encryption Process for Tenant Secrets](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encryption_process.htm&release=264.0.0&type=5)**  
    With field-level encryption, when users submit data, the application server looks for the org-specific data encryption key (DEK) in its cache. If it isn’t there, the application server gets the encrypted tenant secret from the database and asks the regional key management server (KMS) to derive the key. The Shield Platform Encryption service then encrypts the data on the application server. If you opt out of key derivation or use either the External Key Management Service or the Cache-Only Key Service, the encryption service applies your customer-supplied data encryption key directly to your data.
- **[Database Encryption Process](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_process_flow.htm&release=264.0.0&type=5)**  
    Salesforce's Database Encryption operates at the fragment level, encrypting and decrypting data in chunks, typically 64KB or smaller.
- **[Behind the Scenes: The Search Index Encryption Process](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_process.htm&release=264.0.0&type=5)**  
    Salesforce's search engine, powered by Apache Solr and Apache Lucene, organizes record data in a scalable, partitioned search index. Search Encryption secures org-specific search index files (.fdt, .tim, and .tip file types) using a unique AES-256 bit key. This encryption happens at the segment level, ensuring all index operations in memory are encrypted. Access to the encrypted search index and key cache is strictly via programmatic APIs.
- **[How Shield Platform Encryption Works in a Sandbox](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_sandboxes.htm&release=264.0.0&type=5)**  
    Refreshing a sandbox from a production org creates an exact copy of the production org. If Shield Platform Encryption is enabled on the production org, all encryption settings are copied to the sandbox, including tenant secrets created in production. This is true for all Shield Platform Encryption features.
- **[Why Bring Your Own Key?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_why.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption’s Bring Your Own Key (BYOK) feature gives you an extra layer of protection against unauthorized access to critical data. It can also help you meet the regulatory requirements that come with handling financial, health, or personal data. After you set up your key material, use Shield Platform Encryption as you always do to encrypt data at rest in your Salesforce org.
- **[Why Isn't My Encrypted Data Masked?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_masking.htm&release=264.0.0&type=5)**  
    If the Shield Platform Encryption service isn't available, you can mask data in some types of encrypted fields. Masking data helps you troubleshoot encryption key issues, not control user access to data. If you have data that you don't want some users to see, revisit those users' field-level security settings, record access settings, and object permissions.
- **[Shield Platform Encryption in Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_hyperforce.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption operates in parallel with volume-level encryption. By default, Hyperforce provides volume-level encryption for data at rest. Volume-level encryption protects all the data on a disk with one encryption key, which Salesforce owns and manages. With Shield Platform Encryption, you can encrypt your data in Hyperforce with unique keys that you control and manage. Also, if your org is on Hyperforce, you can use Database Encryption to encrypt the entire transactional database.
- **[Deploy Applications with Shield Platform Encryption Enabled](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_deployment.htm&release=264.0.0&type=5)**  
    As a developer, you can deploy applications to your org by using tools such as Salesforce Extensions for Visual Studio Code, Migration Tool, and Postman. When you deploy your application, the setting of the Encrypted Field attribute is determined by its setting in the target org.

#### See Also

- [Strengthen Your Data’s Security with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&release=264.0.0&type=5 "Shield Platform Encryption gives your data a whole new layer of security while preserving critical platform functionality. You can encrypt sensitive data at rest, not just when transmitted over a network, so your company can confidently comply with privacy policies, regulatory requirements, and contractual obligations for handling private data.")