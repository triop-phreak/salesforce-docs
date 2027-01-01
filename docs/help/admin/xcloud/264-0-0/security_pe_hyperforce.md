---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a0edb4f66e06fb7a10874cd8f2d038845844a39613c55c8cf22aec4cae2a604
title: Shield Platform Encryption in Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_hyperforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_hyperforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 154c13c006ff12895f864c085c4e4c7413ad11b637bf0849ebb268544864d52c
description: Shield Platform Encryption operates in parallel with volume-level encryption. By default, Hyperforce provides volume-level encryption for data at rest. Volume-level encryption protects all the data on a disk with one encryption key, which Salesforce owns and manages. With Shield Platform Encryption, you can encrypt your data in Hyperforce with unique keys that you control and manage. Also, if your org is on Hyperforce, you can use Database Encryption to encrypt the entire transactional database.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Shield Platform Encryption in Hyperforce

Shield Platform Encryption operates in parallel with volume-level encryption. By default, Hyperforce provides volume-level encryption for data at rest. Volume-level encryption protects all the data on a disk with one encryption key, which Salesforce owns and manages. With Shield Platform Encryption, you can encrypt your data in Hyperforce with unique keys that you control and manage. Also, if your org is on Hyperforce, you can use Database Encryption to encrypt the entire transactional database.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

Shield Platform Encryption features work in Hyperforce just like they do in implementations running on Salesforce’s first-party infrastructure. You can generate a unique key with Salesforce, or bring your own customer-supplied key, and rotate, export, and delete key material on demand. You can also encrypt files and attachments and data in CRM Analytics, Chatter, search indexes, and the event bus. And you can gather statistics about how much of your data is encrypted and, of that data, how much of it’s encrypted by active key material. This extra layer of security and control can help you meet your auditing, regulatory, contractual, and compliance requirements.

#### See Also

- [What You Can Encrypt](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encryptable_data.htm&release=264.0.0&type=5 "Shield Platform Encryption provides key management and encryption options that help you meet compliance and regulatory requirements. It also adds extra protection to data stored at rest. You can opt for Database Encryption that encrypts most data within your transactional database. For more targeted protection and granular key management control, use field-level encryption (FLE) on individual standard and custom fields.")