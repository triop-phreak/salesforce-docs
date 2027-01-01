---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b6340988ceced91a9bacc85b8111225a72276af3cd27fc9522941c428f48807
title: Platform Encryption Analyzer in Shield Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shield_extension_analyzer_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shield_extension_analyzer_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae720f0446a0c6757b95131414a087b744cc17bd537cac58417b2eed53642ce4
description: By encrypting sensitive data, you build extra layers of data protection and work toward meeting compliance and regulatory requirements. The Shield Extension managed package includes the Platform Encryption Analyzer, a tool for identifying and assessing fields that are suitable for field-level encryption. It simplifies the encryption process and helps you implement your encryption policies faster.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Platform Encryption Analyzer in Shield Extension

By encrypting sensitive data, you build extra layers of data protection and work toward meeting compliance and regulatory requirements. The Shield Extension managed package includes the Platform Encryption Analyzer, a tool for identifying and assessing fields that are suitable for field-level encryption. It simplifies the encryption process and helps you implement your encryption policies faster.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Shield or Salesforce Shield Platform Encryption add-on subscription.</td></tr></tbody></table>

With the Platform Encryption Analyzer, select and analyze fields for compatibility with field-level encryption. The detailed analysis applies one of four categories to each field: `All Clear` (ready for encryption), `Blocked by Configuration` (requires adjustments), `Blocked by Platform` (can't be encrypted due to platform limitations), and `Encrypted by Shield` (already encrypted). With this information, identify which configurations impact blocked fields and know where to go to make them encryptable. Analyzing fields for compatibility before you start saves you time when setting up your encryption policy.

You can also use Sensitivity Level and Compliance Category filters to focus on the most sensitive fields. This analysis lets you make smart choices about which fields to encrypt and which to leave out from field-level encryption, based on your company's needs. For instance, an admin sees that the Credit Card Number field value is `All Clear` and can be encrypted, but the Social Security Number field value is `Blocked by Configuration` and requires adjustments before encryption. The admin can then adjust the necessary settings and encrypt the Social Security Number field. This strategy ensures the operational integrity of the Salesforce environment while safeguarding critical data.

Read more about the Platform Encryption Analyzer in the [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).