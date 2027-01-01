---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ad9006cf31212ce45de768edef5a977309389704863f985c2c273184d34d0f2
title: Platform Encryption Q&A
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_platform_encryption_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_platform_encryption_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea30ac67160a59a4b1d5463149b2cab6cd26571eb45d698a9e65dff1a80b3ed9
description: Here are some frequently asked questions about platform encryption.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Platform Encryption Q&A

Here are some frequently asked questions about platform encryption.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

 
| Question | Answer |
| --- | --- |
| What are the hardware and software requirements for using Platform Encryption? | None. The crypto functions run natively on the Salesforce’s platform. No custom code is required to encrypt or ​decrypt data. |
| Must I encrypt all of my data when using Platform Encryption? | No. Not all data is sensitive, so encryption isn't always required. Also, unnecessarily encrypting data can affect performance and functionality. However, if you choose, you can encrypt the entire transactional database by using Database Encryption. |
| When I enable Platform Encryption, how are my existing encrypted fields affected? | The Platform Encryption process doesn't affect fields encrypted using Classic Encryption. |
| When I enable Platform Encryption, will my users experience performance delays? | Your users are unlikely to detect any difference in the performance of their day-to-day use of Salesforce when Shield Platform Encryption is enabled. Before enabling it in your production org, we recommend that you enable Shield Platform Encryption in a full copy sandbox and test it under real-world conditions. |
| What encryption algorithm is used with Platform Encryption? | For FLE and Database Encryption, the Platform Encryption uses symmetric key encryption and a 256-bit Advanced Encryption Standard (AES) algorithm to encrypt data stored on the Salesforce platform. Data encryption and decryption occur on the application servers. Encryption is integrated into the Salesforce application so the application knows when data must be encrypted or decrypted. Whether you're accessing data through the user interface or the API, encryption and decryption are handled the same way. |
| Can I access tenant secrets using the API? | Yes. For example, for FLE, you can use the API to define an automatic process to rotate the Platform Encryption key regularly. For detailed information, search for TenantSecret in the Object Reference for Salesforce and Lightning Platform. |
| Do data encryption keys held in memory rotate automatically when Salesforce rotates the master secret? | No. While Salesforce rotates the master secret on a per-release basis, customers' data encryption keys aren't impacted. No new data encryption key is derived automatically. |
| I use Platform Encryption, and the Encrypted checkbox isn't visible when I create or edit an existing custom field. Why? | Only Email, Phone, Text, Text Area, Text Area (Long), Text Area (Rich), Date, Date/Time and URL custom field types are available for encryption. |
| What happens to existing data if I rotate a tenant secret? | When you generate a new tenant secret, existing encrypted data remains encrypted and accessible as long as the old tenant secret isn't destroyed. (Because of the architecture of Database Encryption, its keys are never destroyed.) New data is encrypted by using the new tenant secret. There's no functional difference to the user. |
| How finely can I control what data is encrypted with Platform Encryption? | For field data, you control which supported standard and custom fields to encrypt. For files and attachments, you control whether encryption is enabled in your organization. |
| If I enable Platform Encryption, is the format for custom phone, email, and URL fields preserved? | Yes, formats for custom phone, email, and URL fields are preserved when they're encrypted. |
| Are the Hardware Security Module (HSM) network appliances shared by multiple tenants? | Yes. Key material produced by an HSM is either a per-release secret or a per-tenant secret. Both are required to encrypt your data, so no two tenants have the same data encryption keys. |
| Do third-party vendors have access to the Hardware Security Modules (HSM)? | No. Salesforce controls access to the HSMs exclusively. |
| How long are the tenant secret, primary secret, and data encryption keys? | 256 bits in length. |
| Where is my data encryption key stored? | The keys are stored only in memory and never persisted on disk. |
| Can I manage my keys outside of Salesforce? | Yes. You can store your key outside of Salesforce and have either the External Key Management service or the Cache-Only Key Service fetch it on demand from a key service that you control. |
| What is the limit for how many keys we can have? | You can have up to 50 active and archived FLE tenant secrets across all types of tenant secret. Database tenant secrets are not included in this limit. For example, you can have one active and 49 archived Fields and Files (Probabilistic) tenant secrets, and the same number of Analytics tenant secrets. This limit includes Salesforce-generated and customer-supplied key material. |
| What if I already have too many active and archived secrets? | If you run into the 50 limit, review your encryption coverage statistics to find our your active key coverage. Choose one or more keys to destroy. Don't destroy any of them until you synchronize the data they encrypt with an active key. |
| Are keys I store outside of Salesforce part of the 50-key limit? | There is an across-the-board limit of 50 undestroyed keys. This includes keys managed by external services via EKM, BYOK, and the Cache-Only Key service. |
| How is my organization-specific key generated? | The data encryption keys are derived by a key derivation function (KDF) that combines a primary secret with an organization-specific tenant secret and a randomly generated 128-bit string. |
| Where are encryption policies defined? | Your organization defines its own policies. |
| Can I re-encrypt encrypted data? | Yes. You can review your encryption coverage statistics to find our your active key coverage. Then if you want, you can synchronize the encryption of your data with the most recent tenant secret using the Background Encryption Service. |
| Can a Platform Encryption key be shared across more than one organization? | No. Encryption keys are specific to an organization and can't be shared with other organizations. Further, a key can be used for only 1 feature. For example, a key for FLE can't be used for Search Indexes. |
| Does encrypting fields, files, and attachments with Platform Encryption count against my organization's storage limits? | No. Encryption and decryption do count against your organization's per-transaction Apex limits, but they aren't counted as separate transactions. |
| How many fields can I encrypt? | Salesforce doesn't impose a hard limit on the number of fields that you can encrypt, but there is one functional limitation. If you have Shield Platform Encryption enabled and you want to deploy packages, you can only deploy 80 fields at a time. If you configure 80 or more fields to encrypt, you must deploy the package in phases, with fewer than 80 fields in each phase. |
| If I can see encrypted data, can Salesforce Support representatives also see the data? | Yes, if they have access to the object, record and field. |
| Since turning on Database Encryption is a permanent action, what happens if I don't renew my subscription? | If your Salesforce Shield or Shield Platform Encryption license expires, you lose the ability to manage and rotate your encryption key material. Salesforce no longer guarantees Database Encryption, and it's harder to verify the encryption status of your data at any given time. |