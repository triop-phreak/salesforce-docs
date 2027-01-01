---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd87eda48b08e5f139d0948124a8ec372b765db276263137c14de1a739be7098
title: Learn About Encrypting Standard and Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_tle_fle_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_fle_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34c6a06fabbd688fa9e382fd678e50d2b38ea6a43a8332a51565260361845ef6
description: With Field Level Encryption (FLE), you choose the specific fields that you want to protect with Shield Platform Encryption. You can encrypt standard and custom fields that are compatible with the Shield Platform Encryption service with key material that you control.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Learn About Encrypting Standard and Custom Fields

With Field Level Encryption (FLE), you choose the specific fields that you want to protect with Shield Platform Encryption. You can encrypt standard and custom fields that are compatible with the Shield Platform Encryption service with key material that you control.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption.</td></tr></tbody></table>

When data classification exercises identify sensitive information that requires more layers of key management control, you can use FLE, even if you’re also using Database Encryption. Key life cycle management, auditing, and analytics are often essential from a regulatory compliance and data privacy perspective. You can manage more of the key life cycle with FLE than with Database Encryption alone. Gather encryption statistics for proof of encryption during audit exercises, synchronize data with active keys, and bring your own keys for more granular control over key material.

You can encrypt fields individually using FLE alone, or in conjunction with Database Encryption. When you choose to use FLE when Database Encryption is on, the standard and custom field encryption happens before database encryption.

- **[Differences Between Probabilistic and Deterministic Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_probabilistic_deterministic_diffs.htm&release=264.0.0&type=5)**  
    In Shield Platform Encryption, probabilistic encryption randomizes the ciphertext output each time the same plaintext is encrypted. This enhancing security by making patterns harder to discern but it also prevents filtering or exact-match searches on encrypted data. Conversely, deterministic encryption always produces the same ciphertext for a given plaintext. This allows for filtering, sorting, and equality comparisons on encrypted fields, but with a slight reduction in randomness compared to probabilistic encryption.
- **[Which Standard Fields Can I Encrypt?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_standard_fields.htm&release=264.0.0&type=5)**  
    With field-level encryption, you can encrypt certain fields that you select on standard and custom objects. With some exceptions, encrypted fields work normally throughout the Salesforce user interface, business processes, and APIs. If you use Database Encryption, all standard fields are encrypted.
- **[Which Custom Fields Can I Encrypt?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_custom_fields.htm&release=264.0.0&type=5)**  
    With field-level encryption (FLE), you can apply Shield Platform Encryption to the contents of certain custom field types. If you use Database Encryption, all custom fields are encrypted.
- **[What Other Fields Can I Encrypt?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encrypt_other_data.htm&release=264.0.0&type=5)**  
    In addition to standard and custom field data and files, Shield Platform Encryption supports encrypting fields in the Salesforce B2B Commerce managed package, and custom fields in installed managed packages.

#### See Also

- [How Shield Platform Encryption Works](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_concepts.htm&release=264.0.0&type=5 "Shield Platform Encryption helps you encrypt your data with keys that you manage. It uses two methods to protect your data: key derivation and direct encryption. For field-level encryption and Database Encryption, it uses a derived key composed of a unique tenant secret that you control and a primary secret that Salesforce maintains. For External Key Management (EKM) and databases that support root keys, a root key wraps the data encryption keys (DEKs) that directly encrypt and decrypt your data. You control the root key. Platform Encryption for search indexes, Archive, Backup & Recover Next, and Data 360 support root keys.")
- [Manage Field-Level Encryption from Setup](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_set_up_field_level_encryption.htm&release=264.0.0&type=5 "Set up and maintain your Field-Level Encryption (FLE) policy from the Encryption Settings page in Setup. As a Shield Platform Encryption feature, FLE supports custom fields in Lightning Experience, in Salesforce Classic, and in installed managed packages. Salesforce plans to retire Field-Level Encryption from the Setup UI in Winter ’27. For an improved experience, manage Field-Level Encryption from the Shield app instead.")