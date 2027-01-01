---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34f810ce06daaa8f9a08a2c46b58870daa9e5353f111c6a51e8b59e088c01f98
title: Onboard Database Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_onboard_switch_to_dbe.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_switch_to_dbe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bf3a80d4e2a66e1eb9a63578790876675b7b220406044d00515d2850ddd8cd2
description: Database Encryption will give you sufficient encryption coverage for your org's data in Salesforce's transactional database.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Onboard Database Encryption

Database Encryption will give you sufficient encryption coverage for your org's data in Salesforce's transactional database.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions using Hyperforce.</td></tr></tbody></table>

If you work with large files, enable [Files and Attachments](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview_files.htm&release=264.0.0&type=5 "Shield Platform Encryption adds extra protection to sensitive data contained in files and attachments. As a result, documents, images, and other files uploaded to Salesforce remain encrypted. When you turn on encryption, the body of each new file or attachment is encrypted as it's uploaded to the platform."). And if you are concerned with searches of sensitive data, enable [Search Index](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_index_about.htm&release=264.0.0&type=5 "Except for Data 360, Salesforce products use traditional keyword indexing and store these keywords at rest in search index files. Shield Platform Encryption Add another layer of defense for personally identifiable information (PII) or other sensitive data that users search for. Encryption keeps tokenized search indexes unreadable to unauthorized parties if the indexes are compromised.") encryption.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important

Once you have enabled Database Encryption, it remains in place. There is no option to turn it off at the present time.

Also, you cannot synchronize existing data with the new active tenant secret. While key rotation is supported, Salesforce automatically synchronizes data to the latest key over time. There is no self-service sync option for Database Encryption.

Database Encryption encrypts the entire transactional database. This includes all fields, and any small files that are contained within the database.

## Prepare for Database Encryption

To prepare for Database Encryption we recommend these steps:

- Perform a thorough security review to assess your current encryption status and plan your strategy.
- Read about [Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_database_encryption.htm&release=264.0.0&type=5 "Database Encryption is available to all Hyperforce customers with a Shield or Shield Platform Encryption license. You can encrypt most of your data without impeding filtering, sorting, or impeding the many Salesforce features that rely on sorting and filtering. Because most of your data is encrypted by default with a tenant-specific key, Database Encryption helps you meet your compliance and regulatory requirements with minimal effort."), [how it works](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_process_flow.htm&release=264.0.0&type=5 "Salesforce's Database Encryption operates at the fragment level, encrypting and decrypting data in chunks, typically 64KB or smaller."), and [how to set it up](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_set_up_database_encryption.htm&release=264.0.0&type=5 "You can choose to implement the broadest protection of your data by encrypting the entire transactional database. With database encryption, all data in the transactional database is encrypted at the data tier level.").
- Try the feature in a fresh development org.
- Plan to test Database Encryption in a sandbox thoroughly before migrating your production org.

## First Use of Database Encryption

When you first enable Database Encryption, Salesforce creates your tenant secret automatically. To ensure the new secret is properly backed up within the Salesforce Key Management Server (KMS), we wait 24 hours before using it. During the first 24 hours, a Salesforce-owned tenant secret unique to your org is used for encrypting data. After 24 hours, the Salesforce-owned tenant secret is archived, and your new tenant secret is used.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This 24-hour delay happens whenever you rotate a Database Encryption tenant secret.

Unlike for Field Level Encryption, synchronization is not available for Database Encryption. As users edit existing data, it is reorganized into new immutable encrypted fragments, and encrypted using the current tenant secret. This process is organic and gradual.

## Useful Shield Platform Encryption Additions

While Database Encryption enables the widest coverage for standard and custom fields, other Shield Platform Encryption features can widen your protection even further. Check out the section [What You Can Encrypt](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encryptable_data.htm&release=264.0.0&type=5 "Shield Platform Encryption provides key management and encryption options that help you meet compliance and regulatory requirements. It also adds extra protection to data stored at rest. You can opt for Database Encryption that encrypts most data within your transactional database. For more targeted protection and granular key management control, use field-level encryption (FLE) on individual standard and custom fields.") in Help. Your total protection profile can be improved if you also encrypt Files and Attachments, Search Indexes, and Event Bus Data.

You may have standard or custom fields that require compliance documentation. If your compliance policies require traceable encryption for one or more fields, you can use Field Level Encryption (FLE) to encrypt them. Another reason to use FLE is it provides advanced key management. Both External Key management (EKM) and Bring Your Own Key (BYOK) give you more control over your encryption key material.

## Overlapping Encryption

Some encryption features, like FLE and Chatter, overlap the encryption provided by Database Encryption. In these cases, the feature encryption happens first using its tenant secret, and then database encryption is applied using the Database Encryption tenant secret. Users do not notice the difference when they access data encrypted twice in this way.

- **[Onboard Database Encryption after Enabling Field-Level Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_from_fle_to_dbe.htm&release=264.0.0&type=5)**  
    If you have been using FLE, and have decided to take advantage of the benefits of Database Encryption, decide whether you still need to use FLE. Database Encryption will cover all standard and custom fields that you can configure with FLE without any issues with filtering and sorting.
- **[Database Encryption Tradeoffs](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_tradeoffs.htm&release=264.0.0&type=5)**  
    Database Encryption provides you with a way to secure your entire transactional database. Even so, there are some compromises to accept if you use it.