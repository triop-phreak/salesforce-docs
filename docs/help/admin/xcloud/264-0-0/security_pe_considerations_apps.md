---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34647ed516526d1556f9766e1f7f09643693fd2982f86485b92eb741a828bb8b
title: Salesforce Apps That Don’t Support Shield Platform Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_considerations_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dafafd90d7525b256787dd9a75293d44eefd34e532cb6877eb985e460b6118a6
description: Many Salesforce features work as expected when you work with data that’s encrypted with Shield Platform Encryption. Others don’t. When you apply field-level encryption (FLE) and Database Encryption in the same org, standard Shield Platform Encryption limitations apply.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Salesforce Apps That Don’t Support Shield Platform Encryption

Many Salesforce features work as expected when you work with data that’s encrypted with Shield Platform Encryption. Others don’t. When you apply field-level encryption (FLE) and Database Encryption in the same org, standard Shield Platform Encryption limitations apply.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

These apps don’t support data encrypted with Shield Platform Encryption.

- Connect Offline
- Commerce Cloud (Shield Platform Encryption supports Salesforce B2B Commerce version 4.10 and later)
- Einstein Recommendation Engine in Marketing Cloud Engagement (includes Einstein Recommendations, Einstein Web Recommendations, and Einstein Email Recommendations)
- Salesforce Einstein (includes Einstein Search, Sales Cloud Einstein, Einstein Discovery, Einstein Builders, and Einstein Vision and Language)
- Heroku (but Heroku Connect does support encrypted data)
- Marketing Cloud - Engagement (but Marketing Cloud Next, Marketing Cloud Advanced/Growth and Marketing Cloud Connect do support Shield Platform Encryption)
- Sales productivity features that require a public cloud provider to store data
- Social Customer Service
- CRM Analytics (Platform Encryption for Data 360 supports Tableau Next)
- Thunder
- Quip
- Salesforce Billing

These apps and features don’t support Database Encryption.

- Commerce Cloud
- Quip
- MuleSoft
- CRM Analytics
- Heroku
- Background encryption service for data that’s encrypted with Database Encryption
- Export and destroy actions for Database Encryption keys
- On-demand or self-service data sync to the latest Database Encryption keys
- Bring Your Own Key (BYOK) with opt-out of key derivation
- Shield Cache-Only Key Service
- External Key Management (EKM)
- Real-Time Event Monitoring integration for the Database Encryption key lifecycle

Legacy portals (customer, self-service, and partner) don’t support data encrypted with Shield Platform Encryption or Database Encryption. If legacy portals are active, you can’t turn on Shield Platform Encryption.