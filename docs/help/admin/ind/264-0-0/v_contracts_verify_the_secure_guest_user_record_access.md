---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c6ddf4585d51fd830f1889b2ab6db374b81a55c807f1e70c89680605ec1cc74
title: Verify the Secure Guest User Record Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_verify_the_secure_guest_user_record_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_secure_guest_user_record_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c212b952972624cd8b46df41011be2bc906854d64280f2853925ea57b4d371c2
description: Starting with the Salesforce Winter ’21 release, the Secure Guest Users feature is enabled.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Verify the Secure Guest User Record Access

Starting with the Salesforce Winter ’21 release, the Secure Guest Users feature is enabled.

For details, see [Guest User Security Restrictions](https://help.salesforce.com/s/articleview?id=ind.comms_guest_user_security_restrictions.htm&type=5). But you can test the impact of this feature in your org by manually turning it on in a development org (sandbox).

Attention

You can’t turn this feature off if you’ve created any guest user records while the feature was turned on or after the Salesforce Winter '21 release.

1. In Setup, in the Quick Find box, enter **Sharing**.
2. Click **Sharing Settings**.
3. Click **Edit**.
4. From Other Settings, select **Secure guest user record access**.
5. Click **Save**.
    
    ![The Secure guest user record access setting under Other Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/guestuser_setting.jpg)