---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59dcef135b19b950b5f1c16bcb1713802e957fed53e04667b6eaf14bdc81a2d5
title: What You Can Encrypt
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_encryptable_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encryptable_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1443bf5814dc6e70549f1ea10662fd3f8a7cd888032a7cacefd28203ea391bb9
description: Shield Platform Encryption provides key management and encryption options that help you meet compliance and regulatory requirements. It also adds extra protection to data stored at rest. You can opt for Database Encryption that encrypts most data within your transactional database. For more targeted protection and granular key management control, use field-level encryption (FLE) on individual standard and custom fields.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# What You Can Encrypt

Shield Platform Encryption provides key management and encryption options that help you meet compliance and regulatory requirements. It also adds extra protection to data stored at rest. You can opt for Database Encryption that encrypts most data within your transactional database. For more targeted protection and granular key management control, use field-level encryption (FLE) on individual standard and custom fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Beyond database and field-level encryption, you can also encrypt specific types of data and specialized data stores.

- Archives made with the Archive app
- Backups made with Backup & Recover Next
- Chatter data
- CRM Analytics datasets
- Custom fields in installed managed packages that support Shield Platform Encryption
- Data 360 data stores, including its vector-based search indexes
- Event Bus data
- Files and attachments
- Fields in the Salesforce B2B Commerce managed package
- Salesforce search indexes (supports keyword searches, separate from Data 360)

Each encryption feature offers layered defense mechanisms tailored to each type of sensitive data within your Salesforce environment. Shield Platform Encryption uses different keys for each type of data and data store.

- **[Learn About Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_database_encryption.htm&release=264.0.0&type=5)**  
    Database Encryption is available to all Hyperforce customers with a Shield or Shield Platform Encryption license. You can encrypt most of your data without impeding filtering, sorting, or impeding the many Salesforce features that rely on sorting and filtering. Because most of your data is encrypted by default with a tenant-specific key, Database Encryption helps you meet your compliance and regulatory requirements with minimal effort.
- **[Learn About Encrypting Standard and Custom Fields](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_fle_about.htm&release=264.0.0&type=5)**  
    With Field Level Encryption (FLE), you choose the specific fields that you want to protect with Shield Platform Encryption. You can encrypt standard and custom fields that are compatible with the Shield Platform Encryption service with key material that you control.
- **[Learn About Search Indexes](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_index_about.htm&release=264.0.0&type=5)**  
    Except for Data 360, Salesforce products use traditional keyword indexing and store these keywords at rest in search index files. Shield Platform Encryption Add another layer of defense for personally identifiable information (PII) or other sensitive data that users search for. Encryption keeps tokenized search indexes unreadable to unauthorized parties if the indexes are compromised.
- **[Learn About Encrypting Archived Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_archive_about.htm&release=264.0.0&type=5)**  
    Data in production is encrypted by a variety of keys, some of which you control via Shield Platform Encryption. When you move data out of production and into an archive, Salesforce encrypts it with a data encryption key (DEK) that you can pair with a root key via Shield Platform Encryption. You control your root key, which means you maintain control of all keys that encrypt data while it’s in the archive.
- **[Learn About Encrypting Backup & Recover Next Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_backup_recover_about.htm&release=264.0.0&type=5)**  
    Your backups contain the same sensitive data that you encrypt in your production org. It makes sense to protect backups the same way. Shield Platform Encryption extends to Backup & Recover Next and encrypts backup data at rest with a root key that's unique to your org. As a result, your backup data meets the same compliance and regulatory requirements as your production data.
- **[Learn About Encrypting Data 360](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_data_cloud_encrypt_about.htm&release=264.0.0&type=5)**  
    By default, Salesforce encrypts Data 360 data at rest with a Salesforce-managed data encryption key (DEK). With Shield Platform Encryption, you generate and manage a tenant-specific root key that controls your DEK. In this way, you retain control and visibility over the keys that secure your data. Shield Platform Encryption for Data 360 also supports Marketing Cloud Next and Tableau Next wherever they use Data 360.
- **[Learn About Encrypting Files and Attachments](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview_files.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption adds extra protection to sensitive data contained in files and attachments. As a result, documents, images, and other files uploaded to Salesforce remain encrypted. When you turn on encryption, the body of each new file or attachment is encrypted as it's uploaded to the platform.
- **[Learn About Encrypting Event Bus Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_event_bus_about.htm&release=264.0.0&type=5)**  
    Protect event messages and Change Data Capture (CDC) events at rest with Shield Platform Encryption. The event bus stores event and CDC data in temporary files as it flows through integrations and real-time processes. Turning on Event Bus Data encryption makes sure that event bus data in these temporary storage locations is fully encrypted.
- **[Learn About Encrypting Chatter Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_chatter_about.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption provides an additional layer of security for the collaborative discussions and information shared within Chatter. Encrypt data at rest in Chatter feed posts and comments, questions and answers, link names and URLs, poll questions and choices, and content from your custom rich publisher apps.
- **[Learn About Encrypting CRM Analytics Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_crm_analytics_about.htm&release=264.0.0&type=5)**  
    CRM Analytics reports and dashboards sometimes contain confidential business insights, personally identifiable information, or other sensitive data. With Shield Platform Encryption, you can encrypt your CRM Analytics datasets at rest, maintaining compliance and enhancing your data security.

#### See Also

- [Strengthen Your Data’s Security with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&release=264.0.0&type=5 "Shield Platform Encryption gives your data a whole new layer of security while preserving critical platform functionality. You can encrypt sensitive data at rest, not just when transmitted over a network, so your company can confidently comply with privacy policies, regulatory requirements, and contractual obligations for handling private data.")