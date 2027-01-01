---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8c42fc1bb17514f822454d8fcbc761442cc5f6712e7b0ec22451541eddeaafe
title: Onboard to Shield Platform Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_onboard_to_shield_pe.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_to_shield_pe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50967564ddb26eb3fb4b87a6644e62dd9d9f8f5ee7118f9194fb284aeb711038
description: There are several situations that can affect onboarding to the different Shield Platform Encryption features. These depend on the encryption policies you have adopted, and whether you already are using one or more Shield Platform Encryption features.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Onboard to Shield Platform Encryption

There are several situations that can affect onboarding to the different Shield Platform Encryption features. These depend on the encryption policies you have adopted, and whether you already are using one or more Shield Platform Encryption features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

- **[Onboard Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_switch_to_dbe.htm&release=264.0.0&type=5)**  
    Database Encryption will give you sufficient encryption coverage for your org's data in Salesforce's transactional database.
- **[Onboard Field-Level Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_to_fle.htm&release=264.0.0&type=5)**  
    FLE enables you to apply fine-grained encryption to standard and custom fields. You can use FLE with or without Database Encryption enabled.
- **[Onboard Search Index Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_search.htm&release=264.0.0&type=5)**  
    Search is a feature integrated into your Salesforce org. Search index encryption supplies encryption keys specifically for your search indexes, protecting any sensitive information within them. You can turn it on and off at any time. You can also rotate the root key, data encryption key (DEK), or tenant secret.
- **[Onboard BYOK](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_switch_to_byok.htm&release=264.0.0&type=5)**  
    Switch from Salesforce-generated keys to Bring Your Own Key (BYOK) for Shield Platform Encryption.
- **[Onboard External Key Management](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_from_fle_ts_to_ekm.htm&release=264.0.0&type=5)**  
    With External Key Management (EKM), you encrypt data in Salesforce with key material housed in an external key management service (KMS). If you currently use a Salesforce-generated root key or DEK, you can switch to EKM for supported data stores and categories. Shield EKM supports field-level encryption and encryption for data in Data 360, the event bus, and search indexes.