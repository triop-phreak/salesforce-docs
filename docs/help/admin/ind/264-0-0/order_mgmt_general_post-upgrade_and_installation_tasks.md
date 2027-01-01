---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7114691059cf1d9d348da82187773102526d3130c33d6d82d0ea4a4dc8f8247d
title: Industries Order Management General Post-Upgrade and Installation Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_general_post-upgrade_and_installation_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_general_post-upgrade_and_installation_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbba7a37e1f7e94d5169fd56e7676276be1dfd6829d8fa9a4f742e2c7ce5aa41
description: This section contains instructions on how to accomplish post-installation and post-upgrade steps. You can ignore this section if you haven't been directed here by a Post-Installation or Post-Upgrade guide.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Industries Order Management General Post-Upgrade and Installation Tasks

This section contains instructions on how to accomplish post-installation and post-upgrade steps. You can ignore this section if you haven't been directed here by a Post-Installation or Post-Upgrade guide.

Once you've installed or upgraded Industries Order Management (as part of a broader installation or upgrade), you might have certain steps to follow, which are outlined in the post-installation and post-upgrade topics in the following list:

- [Post-Upgrade Guide](https://help.salesforce.com/s/articleview?id=ind.order_mgmt_post_upgrade_steps_for_order_management_winter__23.htm)
- [Post-Installation Guide](https://help.salesforce.com/s/articleview?id=ind.order_mgmt_post_install_steps_for_industries_order_management_winter_23.htm)

- **[Enable Custom Settings](https://help.salesforce.com/s/articleView?id=ind.comms_enable_custom_settings.htm&release=264.0.0&type=5)**  
    There are several custom settings that Order Management can't enable during an upgrade. You must enable these settings yourself.
- **[If You Are Upgrading from a Version Earlier Than Fall '20: Upgrade the Priority Queue Picklist](https://help.salesforce.com/s/articleView?id=ind.comms_if_you_are_upgrading_from_a_version_earlier_than_fall__20__upgrade_the_priority_queue_picklist.htm&release=264.0.0&type=5)**  
    If you're upgrading from a release more recent than the Fall '20 release, then you don't need to do this step.
- **[Add the Sales Bundle Scope to the Appropriate Picklists](https://help.salesforce.com/s/articleView?id=ind.comms_add_the_sales_bundle_scope_to_the_appropriate_picklists_2.htm&release=264.0.0&type=5)**  
    When upgrading your version of Order Management, you might need to add the Sales Bundle option to certain picklists.
- **[OM Plus only: As a test, submit an order from Salesforce to OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_om_plus_only__as_a_test__submit_an_order_from_salesforce_to_om_plus.htm&release=264.0.0&type=5)**  
    The test order validates connectivity to all downstream systems (API gateways, ESBs, point connections, and so on), and communication back to Salesforce. Once you have sent a successful test order, the installation is finished.
- **[OM Standard: Ensure the Order Value Has Been Added to the Scope Picklist Values](https://help.salesforce.com/s/articleView?id=ind.comms_om_standard__ensure_the_order_value_has_been_added_to_the_scope_picklist_values.htm&release=264.0.0&type=5)**  
    Verify that the **Order** value has been added to the Scope picklist values.
- **[OM Standard Only: Run XOMPopulateMainOrderItemIDBatchJob](https://help.salesforce.com/s/articleView?id=ind.comms_om_standard_only__run_xompopulatemainorderitemidbatchjob.htm&release=264.0.0&type=5)**  
    This job improves Order Management performance.
- **[OM Standard Only: Schedule the Future-Dated Task Job](https://help.salesforce.com/s/articleView?id=ind.comms_om_standard_only__schedule_the_future_dated_task_job.htm&release=264.0.0&type=5)**  
    Order Management allows you to set a time in the future when OM will process an orchestration item (for example, the beginning of the next month). Before you can do so, you have to start (or schedule) the job that looks for those future-dated items.
- **[Order Management Plus: Set DataRaptors to Sync from Salesforce to OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_order_management_plus__set_dataraptors_to_sync_from_salesforce_to_om_plus.htm&release=264.0.0&type=5)**  
    When you create new DataRaptors, you can choose to have it synced from Salesforce. For existing DataRaptors, you can choose them individually, or run a script to set them all to be synced.
- **[OM Plus only: Set appropriate DataRaptor bundles and DataRaptor map items to be synced](https://help.salesforce.com/s/articleView?id=ind.comms_om_plus_only__set_appropriate_dataraptor_bundles_and_dataraptor_map_items_to_be_synced.htm&release=264.0.0&type=5)**  
    Beginning with the Spring '21 release, there's a change in the way that DataRaptors are synced to OM Plus.
- **[Add and Enable the OMStdBundleActivationBackCompatibility Custom Setting](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_and_enable_the_omstdbundleactivationbackcompatibility_customsetting_126717.htm&release=264.0.0&type=5)**  
    Before upgrading to Order Management 109.0.3 or later, you must add and enable a custom setting that allows for backward compatibility with older versions. You only need to do this once. The next time you upgrade, you won't have to do this step.
- **[Applying Record Types and Page Layout Assignments for OM Fall '19 and Later](https://help.salesforce.com/s/articleView?id=ind.comms_t_applying_record_types_and_page_layout_assignments_for_om_fall19_andlater_102141.htm&release=264.0.0&type=5)**  
    When you install Industries Order Management, you must apply record types and page layout assignments. Doing so configures or restores Order Management record type visibility and page layouts.
- **[Verifying that Order Management Plus is Working with Salesforce](https://help.salesforce.com/s/articleView?id=ind.comms_t_verifying_that_order_management_plus_is_working_with_salesforce_240673.htm&release=264.0.0&type=5)**  
    Once you have set up Order Management Plus, you must verify that it's working and properly connected to Salesforce.
- **[Configure Settings from the XOM Admin Panel](https://help.salesforce.com/s/articleView?id=ind.comms_configure_settings_from_the_xom_admin_panel_2.htm&release=264.0.0&type=5)**  
    Use the App Launcher to open the Vlocity XOM Administration panel. From there, start or schedule jobs, and manage other configurations.
- **[Order Management Standard (optional): Set up Platform Events](https://help.salesforce.com/s/articleView?id=ind.comms_order_management_standard__optional__set_up_platform_events_2.htm&release=264.0.0&type=5)**  
    We're moving all new customers to Platform Events mode by default. For existing customers like you, we recommend that you switch as well.
- **[Creating a Remote Site Setting for the Callout](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_remote_site_setting_for_the_callout_101304.htm&release=264.0.0&type=5)**  
    Salesforce requires access to any remote site on which callout orchestration items are stored.
- **[Enabling Triggers for Order Management Fall '19 and Later](https://help.salesforce.com/s/articleView?id=ind.comms_t_enabling_triggers_for_order_management_fall19_and_later_102192.htm&release=264.0.0&type=5)**  
    Setting XOMTriggers is only required for fresh installations of Industries Order Management.