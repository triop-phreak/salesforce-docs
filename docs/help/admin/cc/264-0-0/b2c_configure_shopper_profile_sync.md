---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38a86934d3d3561a242aaad08e092e96582974b54eb658a6fc2898681fa53659
title: Configure Shopper Profile Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_shopper_profile_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_shopper_profile_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f21449ace38ee60e480d5761ccb85e70c4f678b3dca7e335563ca2bc8de202a
description: Use Shopper Profile Sync to synchronize registered shoppers between B2C Commerce and your Salesforce org as person accounts.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Shopper Profile Sync

Use Shopper Profile Sync to synchronize registered shoppers between B2C Commerce and your Salesforce org as person accounts.

- Connect your B2C Commerce instance to a Salesforce org. See [Connect Your B2C Commerce to Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note After you connect your B2C Commerce shopper data with your Salesforce org for a different Service, the Trust and Compliance Documentation applicable to that Service applies.
- Make sure that you have admin permissions in both Business Manager and the associated Salesforce org.
- Enable person accounts in your Salesforce org. For details, see [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note To map any custom fields from person accounts, make sure that you've created them in your Salesforce org.
- Configure matching and duplicate rules in your Salesforce org. For details, see [Set Up Person Account Duplicate Rules for Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync.htm&language=en_US).
- If the connected Salesforce org uses Salesforce Order Management, turn on **B2C Integration Data Matching Rules** and set up the Order Management person account duplicate rules before you start the steps in this topic. For details, see [Salesforce Order Management (OMS) Compatibility with Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_salesforce_order_management_oms_compatibility_with_shopper_profile_sync.htm&release=264.0.0&type=5 "B2C Commerce Shopper Profile Sync is compatible with Salesforce Order Management (OMS) by default. When you turn on both features, they work together to maintain a single source of truth for shopper identities.") and [Set Up Guest Shopper Duplicate Rules for Shopper Profile Sync with Salesforce Order Management](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync_som.htm&release=264.0.0&type=5 "The Shopper Profile Sync feature keeps all registered shoppers in sync between B2C Commerce and the connected Salesforce org. Use matching and duplicate rules in Salesforce to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records.").
- If you're migrating existing shopper data, grant admin access to Shopper Profile Sync fields before proceeding. For details, see [Grant Admin Access to Shopper Profile Sync Fields](https://help.salesforce.com/s/articleView?id=cc.b2c_grant_admin_access_to_shopper_profile_sync_fields.htm&release=264.0.0&type=5 "B2C Commerce Shopper Profile Sync writes to several system-controlled fields on person account and contact records. These fields aren't editable by administrators under normal conditions. To support migration, you can grant a temporary permission that lets an admin modify them.").

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)

Warning Enabling Shopper Profile Sync generates an Account Change Data Capture and Contact Change Data Capture (CDC) event for every shopper profile synchronized to your org. If you have an existing CDC integration with downstream systems consuming these events, the initial synchronization can produce a volume of events that significantly exceeds your daily CDC event entitlement.

For example, syncing 10 million shoppers against a 150,000 events/day allocation creates a backlog requiring roughly 60 days for downstream consumers to fully process. This can cause substantial delays in event delivery to any system relying on timely CDC updates, including integrations outside of Shopper Profile Sync. Before proceeding, review your current CDC entitlement, assess the size of your shopper dataset, and confirm whether your downstream systems can tolerate the resulting processing lag. If the projected backlog is unacceptable, contact your account team to discuss increasing your CDC event allocation or coordinating a phased enablement before continuing.

Before making changes to production, set up Shopper Profile Sync in a non-production B2C Commerce instance. Apply this practice to the associated [Salesforce sandbox environment](https://help.salesforce.com/s/articleView?id=platform.deploy_sandboxes_parent.htm&language=en_US) as well. For example, if you change the person account schema, test the changes in a lower environment first, then promote them to production.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)

Warning Avoid refreshing the connected Salesforce sandbox environment to prevent issues with the connection. If you refreshed your connected Salesforce sandbox environment and need help repairing the connection, contact Salesforce Customer Support.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

**Turn On Shopper Profile Sync**

Complete each step in the listed order to configure Shopper Profile Sync. Skipping steps or completing them out of order causes misconfiguration.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **Salesforce Connection**.
3. Click **Get Started** on the Shopper Profile Sync tile.
    
    ![Shopper Profile Sync tile with Get Started button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_sync_get_started.png)
4. If you haven't already connected your B2C Commerce instance to a Salesforce org, follow the setup flow. For more information, see [Connect Your B2C Commerce Instance to Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&language=en_US).
5. Click **Turn On**.
    
    ![Turn On button for Shopper Profile Sync](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_sync_turn_on.jpg)
6. Review and configure your attribute mappings. For more information, see [Attribute Mappings for Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_attribute_mappings_for_shopper_profile_sync.htm&release=264.0.0&type=5 "Attribute mappings define which shopper attributes sync between B2C Commerce and your Salesforce org.").
7. Review and configure duplicate rules. For more information, see [Set Up Person Account Duplicate Rules for Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_person_account_duplicate_rules_for_shopper_profile_sync.htm&release=264.0.0&type=5 "The Shopper Profile Sync feature keeps all registered shoppers in sync between B2C Commerce and the connected Salesforce org. Use matching and duplicate rules in Salesforce to prevent duplicate person accounts when Shopper Profile Sync creates or updates shopper records.").
8. After you finish your attribute mappings, turn on the **Auto-Sync** toggle.
    
    ![Auto-Sync toggle for Shopper Profile Sync](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_sync_auto_sync.png)

When you turn on **Auto-Sync** for the first time, B2C Commerce performs an initial sync to migrate all existing registered shoppers to your Salesforce org. The initial sync is an asynchronous background batch operation. Therefore, person accounts don't appear in Salesforce immediately for all records. The total duration for this initial sync depends on the size of your existing B2C Commerce shopper database.

After the initial sync finishes, B2C Commerce keeps mapped attributes for existing shoppers in sync in both directions.

- B2C Commerce to Salesforce org: A change to a mapped attribute in a shopper profile triggers an update to the connected person account in near real time.
- Salesforce org to B2C Commerce: Updates sync in near real time.

Each sync job processes up to 100,000 records every 30 minutes.

When a shopper registers or logs in through the B2C Commerce API (SCAPI) or a storefront built with PWA Kit or Storefront Next, B2C Commerce creates a person account in your connected Salesforce org in real time if one doesn't already exist.

On SFRA storefronts, B2C Commerce creates a person account in near real time when a shopper registers, including when the shopper creates an account during checkout. Real-time creation isn't supported on SiteGenesis storefronts.

If real-time creation fails, the shopper's registration still finishes, and the next scheduled sync job creates the person account. Shoppers added through customer imports or created in Business Manager also sync during the next scheduled sync job.

After you turn on **Auto-Sync**, the Data Synchronization section shows the sync status, including timestamps for the last completed and next scheduled syncs.

Monitor sync status in the Data Synchronization section. If sync fails, see [Troubleshoot Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshoot_shopper_profile_sync.htm&release=264.0.0&type=5 "Use these troubleshooting steps to diagnose and resolve issues with B2C Commerce Shopper Profile Sync.").

#### See Also

- [Troubleshoot Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshoot_shopper_profile_sync.htm&release=264.0.0&type=5 "Use these troubleshooting steps to diagnose and resolve issues with B2C Commerce Shopper Profile Sync.")
- [Turn Off Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_turn_off_shopper_profile_sync.htm&release=264.0.0&type=5 "Turn off Shopper Profile Sync to stop synchronizing shopper profile updates between B2C Commerce and your connected Salesforce org.")
- [Person Accounts in _Sales Basics_](https://help.salesforce.com/s/articleView?id=sales.account_person.htm&type=5&language=en_US)
- [Turn Off Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.b2c_turn_off_shopper_profile_sync.htm&release=264.0.0&type=5 "Turn off Shopper Profile Sync to stop synchronizing shopper profile updates between B2C Commerce and your connected Salesforce org.")