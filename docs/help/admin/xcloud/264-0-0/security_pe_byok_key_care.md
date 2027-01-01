---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fbc2f2b7d72bd29956de98a244fb313b97fe2be11c102a5ba9fb5d58db53fbb
title: Take Good Care of Your BYOK Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_key_care.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_key_care.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a3eb661bb7efb83cc51feb819a389001ae70b28adb0a6bd4e427525e68a88dc
description: When you create and store your own key material outside of Salesforce, it’s important that you safeguard that key material. Make sure that you have a trustworthy place to archive your key material; never save a tenant secret or data encryption key on a hard drive without a backup.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Take Good Care of Your BYOK Keys

When you create and store your own key material outside of Salesforce, it’s important that you safeguard that key material. Make sure that you have a trustworthy place to archive your key material; never save a tenant secret or data encryption key on a hard drive without a backup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

Back up all imported key material after you upload them to Salesforce. Backing it up ensures that you have copies of your active key material. See [Back Up Your Tenant Secret](https://help.salesforce.com/apex/HTViewHelpDoc?id=security_pe_import_export_keys.htm&language=en_US) in Salesforce Help.

Review your company policy on key rotation. You can rotate and update your keys on your own schedule. See [Rotate Your Encryption Keys](https://help.salesforce.com/apex/HTViewHelpDoc?id=security_pe_rotate_keys.htm&language=en_US).

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)

Warning You are solely responsible for making sure that your data and key material are backed up and stored in a safe place. Also, due to rotation, over time you will accumulate a number of keys. You should back them up into source control, and keep an up-to-date registry of your keys outside of Salesforce. Salesforce can’t help you with deleted, destroyed, or misplaced tenant secrets and keys. Even if you destroy a key in your Salesforce org, we strongly encourage you to preserve your backup copy in source control.