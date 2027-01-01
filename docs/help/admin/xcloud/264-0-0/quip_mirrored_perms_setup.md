---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0262aa42010050da42ab95d6f4b935baae0e6534b4dd1ff1a96866e09143a62f
title: Enable Mirrored Salesforce Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_mirrored_perms_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_mirrored_perms_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0c0141dbe0f0450689dad18ad2fc9b2cea4bf4611fe2dec1fefc377fc93f92a
description: To let users access only the same Salesforce data in Quip as in Salesforce, enable Mirrored Salesforce Permissions.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Enable Mirrored Salesforce Permissions

To let users access only the same Salesforce data in Quip as in Salesforce, enable Mirrored Salesforce Permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

Only a Quip admin can set up Mirrored Salesforce Permissions. Before you enable Mirrored Salesforce Permissions in Quip, keep [these considerations](https://help.salesforce.com/s/articleView?id=xcloud.quip_mirrored_perms_considerations.htm&release=264.0.0&type=5 "When enabling Mirrored Salesforce Permissions in Quip, keep these considerations in mind.") in mind.

1. Go to [https://admin.quip.com](https://admin.quip.com).
2. Log in using your Quip admin email and password.
3. From Settings, select **Salesforce**.
4. Enable **Mirror Salesforce Permissions**.
    
    ![Mirrored Salesforce Permissions enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_enable_mirrored_perms.png)
5. Click **Turn On**.

After Mirrored Salesforce Permissions are on, live apps filter automatically based on the user’s Salesforce permissions. Live Salesforce reports in Quip must be manually refreshed to get the latest data and verify access. [Tell Me More](https://help.salesforce.com/s/articleView?id=xcloud.quip_mirrored_perms_considerations.htm&release=264.0.0&type=5 "When enabling Mirrored Salesforce Permissions in Quip, keep these considerations in mind.")