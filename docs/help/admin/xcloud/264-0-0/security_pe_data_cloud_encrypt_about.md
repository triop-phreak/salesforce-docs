---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c10e1c81a8d8aed96a1530b10895a6a5e19fcf561ac101d88893f9e50c2cfbb5
title: Learn About Encrypting Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_data_cloud_encrypt_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_data_cloud_encrypt_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29aa06dc8d00b6ba3d6105301eab7f78bc9fabb44a92c71a0d8d146c261aeb2f
description: By default, Salesforce encrypts Data 360 data at rest with a Salesforce-managed data encryption key (DEK). With Shield Platform Encryption, you generate and manage a tenant-specific root key that controls your DEK. In this way, you retain control and visibility over the keys that secure your data. Shield Platform Encryption for Data 360 also supports Marketing Cloud Next and Tableau Next wherever they use Data 360.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Learn About Encrypting Data 360

By default, Salesforce encrypts Data 360 data at rest with a Salesforce-managed data encryption key (DEK). With Shield Platform Encryption, you generate and manage a tenant-specific root key that controls your DEK. In this way, you retain control and visibility over the keys that secure your data. Shield Platform Encryption for Data 360 also supports Marketing Cloud Next and Tableau Next wherever they use Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

When you initially turn on encryption for Data 360, Salesforce generates a customer-managed key for you. This key is your Salesforce root key. You can also generate a key outside of Salesforce and upload it through the Bring Your Own Key process. With External Key Management (EKM), you apply keys stored in an AWS KMS account to your Data 360 data. With Platform Encryption for Data 360, all Data 360 data stores are encrypted with the same data encryption key. This coverage extends to Data 360's own vector-based search indexes, which are separate from Salesforce org keyword-based search indexes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Data 360 doesn’t encrypt external DLOs because they’re outside of Data 360.

#### See Also

- [Encrypt Data 360 with Customer-Managed Root Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_enable_pe_for_data_cloud.htm&release=264.0.0&type=5 "By default, Salesforce encrypts all Data 360 data at rest with a Salesforce-managed data encryption key (DEK). With Platform Encryption for Data 360, you can generate and control a Data 360 root key in Salesforce. Your Data 360 root keys are specific to your org and secure the DEKs that encrypt and decrypt your data. In this way, you control the chain of keys that encrypt your data. If you want to generate or manage keys outside of Salesforce, you can also use Bring Your Own Key (BYOK) or Shield External Key Management (EKM).")