---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4a97c900f61fb493cc54db65c4f442becd529ba7edc0180abb0f36f9a2be994
title: Turn On Database Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_tle_set_up_database_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_set_up_database_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26f6306a2810a68a07b0a57d2378a3a21e962603de88bf94bbb3575d302847ab
description: You can choose to implement the broadest protection of your data by encrypting the entire transactional database. With database encryption, all data in the transactional database is encrypted at the data tier level.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Turn On Database Encryption

You can choose to implement the broadest protection of your data by encrypting the entire transactional database. With database encryption, all data in the transactional database is encrypted at the data tier level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

We recommend that you test Database Encryption in a dedicated Sandbox environment before enabling it in production. Check the [required permissions](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_permissions.htm&release=264.0.0&type=5 "Assign permissions to users according to their roles regarding encryption and key management. Some users need permission to select data for encryption, while other users require combinations of permissions to work with certificates or key material. Enable these permissions for user profiles just like you do for any other user permission.") for Shield Platform Encryption to make sure you have access to Setup.

1. From Setup, in the Quick Find box, enter Encryption Settings, and then select **Encryption Settings**.
2. In the Encryption Policy section, turn on **Encrypt the Transactional Database**.

To ensure that the new Database Encryption tenant secret is backed up, Salesforce creates your first database tenant secret and begins encrypting new changes to your org 24 hours after enabling the toggle.

Turning on database encryption affects new and modified content. The amount of time required for full re-encryption depends on the amount of data that was already in the Salesforce org.

#### See Also

- [Learn About Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_database_encryption.htm&release=264.0.0&type=5 "Database Encryption is available to all Hyperforce customers with a Shield or Shield Platform Encryption license. You can encrypt most of your data without impeding filtering, sorting, or impeding the many Salesforce features that rely on sorting and filtering. Because most of your data is encrypted by default with a tenant-specific key, Database Encryption helps you meet your compliance and regulatory requirements with minimal effort.")