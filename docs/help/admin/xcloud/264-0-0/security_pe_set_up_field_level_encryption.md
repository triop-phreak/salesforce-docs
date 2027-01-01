---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ea62502fbca428884dd8d1a29ad1a6ff38dc4156c1ae58e71d52f83f52196d3
title: Manage Field-Level Encryption from Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_set_up_field_level_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_set_up_field_level_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27961a27196ed2076922a8c6dbc94151825aa74aa1582567c4b80c3353a4db0e
description: Set up and maintain your Field-Level Encryption (FLE) policy from the Encryption Settings page in Setup. As a Shield Platform Encryption feature, FLE supports custom fields in Lightning Experience, in Salesforce Classic, and in installed managed packages. Salesforce plans to retire Field-Level Encryption from the Setup UI in Winter ’27. For an improved experience, manage Field-Level Encryption from the Shield app instead.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Field-Level Encryption from Setup

Set up and maintain your Field-Level Encryption (FLE) policy from the Encryption Settings page in Setup. As a Shield Platform Encryption feature, FLE supports custom fields in Lightning Experience, in Salesforce Classic, and in installed managed packages. Salesforce plans to retire Field-Level Encryption from the Setup UI in Winter ’27. For an improved experience, manage Field-Level Encryption from the Shield app instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This page is about Shield Platform Encryption, not Classic Encryption. [What's the difference?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&type=5&language=en_US)

Shield Platform Encryption supports Field-Level Encryption on standard objects and custom objects. Both standard and custom objects can have standard and custom fields.

After you set up a field for Field-Level Encryption, Shield Platform Encryption begins to encrypt records that are new or that are updated after you enable encryption. To encrypt data that existed before enabling encryption, you can synchronize your existing data with your active key material from the Encryption Statistics and Data Sync page.

There are two ways to configure encryption on object fields. To configure one or more standard fields on any standard object at the same time, you can use the Encrypt Standard Fields page in Setup. To configure encryption for a single standard or custom field, you can also use an object’s field details page.

Because the Encrypt Standard Fields page supports only standard fields on standard objects, it doesn’t include these fields:

- Custom fields on standard objects
- Standard fields on custom objects
- Custom fields on custom objects

To configure these types of fields for encryption, you must use the standard- or custom-object field details. If a field is eligible for encryption, you can apply it there.

- **[Apply Encryption to Standard Fields in Salesforce Classic](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_apply_fle_in_classic.htm&release=264.0.0&type=5)**  
    Applying encryption to multiple standard fields at the same time on one or more standard objects is the same process in Salesforce Classic and Lightning Experience. Applying encryption to a standard field on a custom object, a custom field on a standard object, or a custom field on a custom object, in Salesforce Classic is slightly different from the process in Lightning Experience.
- **[Apply Encryption to Standard Fields in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_apply_fle_in_lightning.htm&release=264.0.0&type=5)**  
    You can apply encryption to one or more standard fields at the same time on one or more standard objects by using the Encrypt Standard Fields page. To apply encryption to a standard field on a custom object, a custom field on a standard object, or a custom field on a custom object, do one field at a time.
- **[Encrypt Custom Fields in Installed Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_managed_packages.htm&release=264.0.0&type=5)**  
    If an installed managed package supports Shield Platform Encryption, you can encrypt custom fields in that package. Turn on encryption for custom fields in installed managed packages from the Encryption Settings page, and then apply encryption to custom fields in your installed managed package.

#### See Also

- [Sync Data with Self-Service Background Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats_sync.htm&release=264.0.0&type=5 "Synchronizing your data with your active key material keeps your encryption policy up to date. You can sync data in standard and custom fields, the Attachment—Content Body field, and for field history and feed tracking changes from the Encryption Statistics and Data Sync page in Setup. To synchronize all other encrypted data, contact Salesforce Customer Support.")
- [Learn About Encrypting Standard and Custom Fields](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_fle_about.htm&release=264.0.0&type=5 "With Field Level Encryption (FLE), you choose the specific fields that you want to protect with Shield Platform Encryption. You can encrypt standard and custom fields that are compatible with the Shield Platform Encryption service with key material that you control.")
- [What Other Fields Can I Encrypt?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encrypt_other_data.htm&release=264.0.0&type=5 "In addition to standard and custom field data and files, Shield Platform Encryption supports encrypting fields in the Salesforce B2B Commerce managed package, and custom fields in installed managed packages.")