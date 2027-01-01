---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 493fb25b5e8dbdf098ba1d95cfc3d1c47565e2aecae905662c20418bd344ff69
title: What Other Fields Can I Encrypt?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_encrypt_other_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encrypt_other_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5eff8616872711a1b34c36acef6a490498916183395d362496c187241ec00947
description: In addition to standard and custom field data and files, Shield Platform Encryption supports encrypting fields in the Salesforce B2B Commerce managed package, and custom fields in installed managed packages.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# What Other Fields Can I Encrypt?

In addition to standard and custom field data and files, Shield Platform Encryption supports encrypting fields in the Salesforce B2B Commerce managed package, and custom fields in installed managed packages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

 
| Field Type | Description |
| --- | --- |
| Salesforce B2B Commerce | Shield Platform Encryption for B2B Commerce versions 4.10 and later adds an extra layer of security to the data your customers enter in Salesforce B2B Commerce ecommerce storefronts. For a list of the supported fields, see [Enable Shield Platform Encryption for B2B Commerce for Visualforce Objects](https://help.salesforce.com/s/articleView?id=sales.b2b_commerce_shield.htm&type=5&language=en_US). |
| Custom Fields in Installed Managed Packages | If an installed managed package supports Shield Platform Encryption, you can encrypt custom fields in that package as you encrypt any other custom field. |

#### See Also

- [Manage Field-Level Encryption from Setup](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_set_up_field_level_encryption.htm&release=264.0.0&type=5 "Set up and maintain your Field-Level Encryption (FLE) policy from the Encryption Settings page in Setup. As a Shield Platform Encryption feature, FLE supports custom fields in Lightning Experience, in Salesforce Classic, and in installed managed packages. Salesforce plans to retire Field-Level Encryption from the Setup UI in Winter ’27. For an improved experience, manage Field-Level Encryption from the Shield app instead.")