---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6deeb75690424755113fc5438c5c3d53cac9092593a30c8cfc1b6b56e933af6
title: Onboard Database Encryption after Enabling Field-Level Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_onboard_from_fle_to_dbe.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_from_fle_to_dbe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9100399a927e00165696f9a09b9acce7217a051fdd3dea14c169618c83f54d5
description: If you have been using FLE, and have decided to take advantage of the benefits of Database Encryption, decide whether you still need to use FLE. Database Encryption will cover all standard and custom fields that you can configure with FLE without any issues with filtering and sorting.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Onboard Database Encryption after Enabling Field-Level Encryption

If you have been using FLE, and have decided to take advantage of the benefits of Database Encryption, decide whether you still need to use FLE. Database Encryption will cover all standard and custom fields that you can configure with FLE without any issues with filtering and sorting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions using Hyperforce.</td></tr></tbody></table>

If you plan to stop using FLE on certain fields after Database Encryption is in place, you should wait 24 hours before making any changes to them. After Database Encryption has been enabled for at least 24 hours, turning FLE off on a field removes the encryption from the field, so the field is temporarily unprotected. However, this change also forces the plain text data to be rewritten, which will trigger Database Encryption to encrypt it right away.

For fields that you must keep on FLE even after Database Encryption is enabled, you can perform a no-operation or cosmetic change to the entity. This will trigger an encrypted write to the transactional database for all entities of that type. (In fact you can use this technique to trigger an encrypted write to any field, whether it is using FLE or not.)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important

Once you have enabled Database Encryption, it remains in place. There is no option to turn it off at the present time.

Also, you cannot synchronize existing data with the new active tenant secret. While key rotation is supported, Salesforce automatically synchronizes data to the latest key over time. There is no self-service sync option for Database Encryption.

To prepare for Database Encryption we recommend these steps:

- Plan to test Database Encryption in a sandbox thoroughly before enabling it in your production org.
- If you plan to stop using FLE on certain fields after Database Encryption is in place, you should wait 24 hours before making any changes to them. After Database Encryption has been enabled for at least 24 hours, turning FLE off on a field forces the plain text data to be rewritten, which will trigger Database Encryption to encrypt it right away.
- For fields that you must keep on FLE even after Database Encryption is enabled, you can perform a no-operation or cosmetic change to the entity. This will trigger an encrypted write to the transactional database for all entities of that type.

#### See Also

- [Database Encryption Tradeoffs](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_tradeoffs.htm&release=264.0.0&type=5 "Database Encryption provides you with a way to secure your entire transactional database. Even so, there are some compromises to accept if you use it.")