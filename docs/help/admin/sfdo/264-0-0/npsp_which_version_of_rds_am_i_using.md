---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cfe510842fba5c2022ed1c640e2d9c2d9cb12da983c09a0399b5e71e8944a4a
title: Which Version of Recurring Donations Am I Using?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_which_version_of_rds_am_i_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_which_version_of_rds_am_i_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2c42ab25f6bf738c60af7bf9dae763986546e63821c22d826c8ca49139454b6
description: A Salesforce system administrator can determine the version of recurring donations installed in your org.
products:
  - Nonprofit
release: "264"
---
# Which Version of Recurring Donations Am I Using?

A Salesforce system administrator can determine the version of recurring donations installed in your org.

To determine which version of Recurring Donations is active in your org, a system administrator should:

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. Click **Recurring Donations** | **Recurring Donations**.
3. Click **Upgrade to Enhanced Recurring Donations**.
    
    1. If you DO NOT see **Upgrade to Enhanced Recurring Donations**, then your org is already using Enhanced Recurring Donations. No further action is needed.
    2. If you DO see **Upgrade to Enhanced Recurring Donations**, evaluate the status of your org.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
        
        Note If you see a blank page after clicking Upgrade to Enhanced Recurring Donations, you're missing the required permissions for that page. Assign the apex classes listed in [Configure Recurring Donations](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_recurring_donations.htm&release=264.0.0&type=5 "Learn how to set security permissions, deploy components, and configure settings to use Recurring Donations in your org.") to your profile.

## Evaluate the Status of Your Org

1. If all upgrade steps show a green checkmark, your org is using Enhanced Recurring Donations and the upgrade process is complete. No further action is needed.
    
    ![The Upgrade to Enhanced Recurring Donations page with all steps complete](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/enable-complete.png)
2. If step 2 is checked, but subsequent steps aren't checked, your org is using Enhanced Recurring Donations, but your data might still be in the Legacy Recurring Donations format. This is highly problematic! Complete the upgrade process as soon as you can.
    
    ![The Upgrade to Enhanced Recurring Donations page with some steps not complete.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/upgrade-not-complete.png)
3. If step 2 is set to Disabled, you're using Legacy Recurring Donations. If you're ready to upgrade, follow the instructions in the [Enhanced Recurring Donations Upgrade Guide](https://help.salesforce.com/s/articleview?id=sfdo.npsp_enhanced_rd_upgrade_guide.htm).
    
    ![The Upgrade to Enhanced Recurring Donations page with step 2, Enable Enhanced Recurring Donations, incomplete](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/rd2-disabled.png)