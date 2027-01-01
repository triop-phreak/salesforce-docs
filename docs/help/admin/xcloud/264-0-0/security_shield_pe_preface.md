---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf3e0a6ce78f44f90ba15a974ff3867efc5fc414472b5c2b9c1767146e42ecdf
title: Salesforce Shield Platform Encryption Architecture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_preface.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_preface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2f58b32d2b62f49d7ba69b78f4403b8db4899652059eb53e89f3d41a9309165
description: Salesforce Platform Encryption protects customer data by encrypting various data elements within the Salesforce platform, including fields, search indexes, and the database itself. This encryption provides you with enhanced data security and can help you meet compliance requirements.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Salesforce Shield Platform Encryption Architecture

Salesforce Platform Encryption protects customer data by encrypting various data elements within the Salesforce platform, including fields, search indexes, and the database itself. This encryption provides you with enhanced data security and can help you meet compliance requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

This guide provides information on Shield Platform Encryption, not Classic Encryption. ([What’s the difference?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&language=en_US))

Here's what we'll cover about Salesforce Platform Encryption.

- General encryption details, our encryption philosophy, and considerations on implementing encryption policies in your org
- Details and flow descriptions of the key management processes of each feature
- Technical description of our key derivation architecture
- Detailed descriptions of each of these encryption features available in Shield Platform Encryption:
    - Database Encryption, an example of encryption at the data tier.
    - Field-level encryption (FLE), an example of application-tier encryption.
    - Search Index Encryption.
- Detailed descriptions of these key material types supported by Database Encryption, FLE, and Search Index Encryption
    - External Key Management (EKM).
    - Bring Your OwnKeys (BYOK).
    - Cache-Only Keys (CoK).