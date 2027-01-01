---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8b56dfd05846e0b65457d73cf3af804e3f3b9e107495a752aa7f0baaf68a525
title: Learn About Encrypting CRM Analytics Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_crm_analytics_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_crm_analytics_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31d3396789c0b0ca9b5ca6a045f04fa8d95ae8f9ec00c47d6526f85d195c1957
description: CRM Analytics reports and dashboards sometimes contain confidential business insights, personally identifiable information, or other sensitive data. With Shield Platform Encryption, you can encrypt your CRM Analytics datasets at rest, maintaining compliance and enhancing your data security.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Learn About Encrypting CRM Analytics Data

CRM Analytics reports and dashboards sometimes contain confidential business insights, personally identifiable information, or other sensitive data. With Shield Platform Encryption, you can encrypt your CRM Analytics datasets at rest, maintaining compliance and enhancing your data security.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption.</td></tr></tbody></table>

When you turn on encryption for CRM Analytics, Salesforce applies your tenant secret to new datasets created or updated from encrypted Salesforce data. Shield Platform Encryption uses the same key management architecture for CRM Analytics data as other Shield-encrypted data. Authorized users see the unencrypted data in analytical dashboards and reports.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Data that’s in CRM Analytics before encryption is turned on isn’t encrypted. If existing data is imported from Salesforce objects through the data flow, the data becomes encrypted on the next data flow run. Other existing data, such as CSV data, must be reimported to become encrypted. Although existing data isn’t encrypted, it’s still accessible and fully functional in its unencrypted state when encryption is enabled.

You can use this feature on its own or along with Database Encryption. When you choose to encrypt CRM Analytics Data when Database Encryption is on, the CRM Analytics is first encrypted with its own Analytics tenant secret.

#### See Also

- [Encrypt CRM Analytics Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_analytics_enable.htm&release=264.0.0&type=5 "To get started with CRM Analytics Encryption, generate a tenant secret with Shield Platform Encryption. After you generate a CRM Analytics tenant secret, CRM Analytics Encryption uses the Shield Platform Encryption key management architecture to encrypt your CRM Analytics data.")