---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f6f158801dddd0a871cb29ea1cf5e1a9b63bc0e428989bb1ed92b9bd719794e
title: Manage Field-Level Encryption from the Shield App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_fle_from_shield_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_fle_from_shield_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7823c220ef8632f545cec58262eaf9d1b3569d8b5a0348b27442c150de40ed65
description: Set up and maintain your Field-Level Encryption (FLE) policy from the Shield app. Assess the impact of encrypting fields, turn encryption on or off, and update your encryption schemes as needed.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Field-Level Encryption from the Shield App

Set up and maintain your Field-Level Encryption (FLE) policy from the Shield app. Assess the impact of encrypting fields, turn encryption on or off, and update your encryption schemes as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This page is about Shield Platform Encryption, not Classic Encryption. [What's the difference?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&type=5&language=en_US)

FLE gives you fine-grained control over what to encrypt. By encrypting only the specific object fields that contain sensitive information, you can comply with your security needs without undue performance issues. When using FLE, we recommend that you focus on your most sensitive fields in alignment with your encryption policy.

Shield Platform Encryption supports Field-Level Encryption on standard objects and custom objects. Both standard and custom objects can have standard and custom fields.

After you set up a field for Field-Level Encryption, Shield Platform Encryption begins to encrypt records that are new or that are updated after you enable encryption. To encrypt data that existed before enabling encryption, you can synchronize your existing data with your active key material from the [Encryption Statistics and Data Sync](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats_gather.htm&release=264.0.0&type=5 "The Encryption Statistics and Data Sync page shows you how much of your data is encrypted by Shield Platform Encryption, and how much of that data is encrypted by active key material. Use this information to inform your key rotation actions and time lines. You can also use the Encryption Statistics page to collect information about the fields and objects you want to synchronize with the background encryption service.") page.

#### See Also

- [Manage Field-Level Encryption from Setup](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_set_up_field_level_encryption.htm&release=264.0.0&type=5 "Set up and maintain your Field-Level Encryption (FLE) policy from the Encryption Settings page in Setup. As a Shield Platform Encryption feature, FLE supports custom fields in Lightning Experience, in Salesforce Classic, and in installed managed packages. Salesforce plans to retire Field-Level Encryption from the Setup UI in Winter ’27. For an improved experience, manage Field-Level Encryption from the Shield app instead.")