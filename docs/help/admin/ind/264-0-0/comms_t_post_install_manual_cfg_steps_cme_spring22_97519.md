---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ecf1a7cf89918139b4927d21bc3902c7cf3160509085f405a5e7554b1d71bc0
title: Post-Install Steps for ​CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_post_install_manual_cfg_steps_cme_spring22_97519.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_post_install_manual_cfg_steps_cme_spring22_97519.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 577345a5d5f35a2c9c17de37bee05cbd676f6570ee5f9ca6c6ebc484b98695b2
description: If you are new to CME and have recently installed the Spring '22 release, follow these necessary manual configuration steps to set up and customize CME.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post-Install Steps for ​CME Spring '22

If you are new to CME and have recently installed the Spring '22 release, follow these necessary manual configuration steps to set up and customize CME.

You can perform the post-install steps manually or using the Vlocity Installation Assistant.

- Post-Install Using the Vlocity Installation Assistant: You can use the Vlocity Installation Assistant to guide you through the required post-installation steps. See Vlocity Installation Assistant.
- Post-Install Manual Steps: If you don't choose to use the Vlocity Installation Assistant, then perform the Post-Install Manual Steps. However, Vlocity recommends that you use the Installation Assistant.

After you have installed the applications package, you must perform the following steps.

1. Configure the default cache partition:
    
    - From Setup, in the **Quick Find** box, enter Platform Cache.
    - Click Platform Cache.
    - Beside **CPQPartition**, click Edit.
    - In the **Org Cache Allocation** section, set the **Organization** cache to 2.
    - Click Save.
    - Repeat steps c to e for VlocityAPIResponse, VlocityMetadata, and OrchestrationItems
    
    For details, see [Configuring CPQ Platform Cache](https://help.salesforce.com/s/articleView?id=ind.comms_configuring_cpq_platform_cache.htm&language=en_US).
2. Configure custom settings:
    
    - From **Setup**, in the Quick Find box, enter Custom Settings.
    - Click **Custom Settings**.
    - Next to **Trigger Setup**, click **Manage**. The Trigger Setup page appears.
    - Make sure the **AllTriggers** custom setting is **On**. These triggers generate global keys.
        
        For more detail, see [Enabling the AllTriggers Custom Setting](https://help.salesforce.com/s/articleView?id=ind.comms_enabling_the_alltriggers_custom_setting.htm&language=en_US).
    - Set the **Party.EnablePartyModel** custom setting to **On** if you plan to use Party Relationships and the Relationship GraphParty-Bound Relationship Graphs for Accounts, Contacts, and Households. If you do not plan to use party relationships, leave **Party.EnablePartyModel** in its default setting, which is Off.
        
        For more detail, see [Enabling the Party Model Trigger](https://help.salesforce.com/s/articleView?id=ind.comms_enabling_the_party_model_trigger.htm&language=en_US).
    - Verify the **EPCProductTrigger** setting is enabled. If the **EPCProductTrigger** setting is not defined, add it and enable it.
    - On the Custom Settings page, next to **Run Trigger and Workflow**, click **Manage**. The Run Trigger and Workflow page appears.
    - Verify that a user or profile is defined. If not, click **New** and add a new user or profile to the setting.
    - Click **Save**.
3. [Create a remote site setting to support canceling orders](https://help.salesforce.com/s/articleView?id=ind.comms_settings_to_support_canceling_orders.htm&language=en_US).
4. Add the following picklist values:
    
    - Multiplay to the Product Family picklist field for the Product object. Also, manually activate Product Family picklist field values for the Offer Migration Plan object.
    - ReliesOn to the **RelationshipType** field of the **AssetRelationship** standard object. ReliesOn is the API name. Change the label name to Relies On.
    
    For a complete reference of picklist values, see [CME Picklist Values](https://help.salesforce.com/s/articleView?id=ind.comms_picklist_value_activation.htm&language=en_US). To learn how to add picklist values, see [Adding Picklist Values](https://help.salesforce.com/s/articleView?id=ind.comms_adding_picklist_values.htm&language=en_US).
5. Install cards and templates:
    
    - From the App Launcher, click Vlocity Cards, then click the **Additional Actions** arrow in the top-right and install and activate all cards shown.
    - From the App Launcher, click Vlocity Templates, then click the **Additional Actions** arrow in the top-right and install and activate all templates shown.
    
    For more information, see [Installing Cards, Templates, and OmniScripts](https://help.salesforce.com/s/articleView?id=ind.comms_installing_cards__templates__and_omniscripts.htm&language=en_US).
6. In the Vlocity CMT Administration tab under Maintenance Jobs, run the following jobs in the sequence below:
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
    
    Tip
    
    If you don’t see this tab, click the **All Tabs** button ![All Tabs button in Salesforce Classic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_alltabsbutton.jpg) in Salesforce Classic or the App Launcher ![App Launcher button in Lightning Experience.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_applauncher.jpg) in Lightning Experience and then select **Vlocity CMT Administration**.
    
    - [Account Hierarchy Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_account_hierarchy_maintenance.htm&language=en_US) -- This job builds a streamlined version of the account hierarchies in the Data Store sObjects, enabling the Refresh Platform Cache job to use the hierarchy data.
    - [Interface Implementation Maintenance (Restore)](https://help.salesforce.com/s/articleView?id=ind.comms_interface_implementation_maintenance__restore_.htm&language=en_US) -- This job creates or restores the default set of Vlocity Communications interfaces and implementations.
    - [Interface Implementation Maintenance (Merge)](https://help.salesforce.com/s/articleView?id=ind.comms_interface_implementation_maintenance__merge_.htm&language=en_US) -- Merges existing interfaces and implementations with the default Vlocity interfaces and interface implementations.
    - [Field Maps Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_field_maps_maintenance.htm&language=en_US) -- This job restores default Field Mapper settings that the CPQ flow uses to map fields between objects.
    - [Object Map Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_object_maps_maintenance.htm&language=en_US) -- This job deletes existing object mappings and creates default Object Mapper settings for Opportunity, Quote, Order, Asset, and related objects.
7. In the Vlocity CMT Administration tab under Upgrade Jobs, run the following jobs in the sequence below:
    
    - [Populate Product Selling Period](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_epc_schema.htm&language=en_US): Populates Selling Periods datetimes from old Effective dates for each product.
    - [Populate Requested Start Date](https://help.salesforce.com/s/articleView?id=ind.comms_populate_requested_start_date.htm&language=en_US): Populates Requested Start date-times from old Request dates for each order.
    - [Populate Product Hierarchy Global Key Path](https://help.salesforce.com/s/articleView?id=ind.comms_populate_product_hierarchy_global_key_path.htm&language=en_US): Populates the product hierarchy global key path from the product hierarchy path for Promotion Item and Override Definition objects.
    - [Upgrade Encrypted Field on Attribute Object](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_encrypted_field_on_attribute_object.htm&language=en_US): Updates the Encrypted field on Attribute records based on attribute assignment data.
    - [Populate Missing Action Field in XLIs](https://help.salesforce.com/s/articleView?id=ind.comms_populate_missing_action_fields_in_xlis.htm&language=en_US): Queries all XLIs (OrderItem, QuoteLineItem, OpportunityLineItem records) that do not have Action\_c field populated, uses the ProvisioningStatus\_\_c field value to derive value for the Action\_\_c field and updates Action\_\_c.
    - [Create Relationship Records](https://help.salesforce.com/s/articleView?id=ind.comms_create_relationship_records.htm&language=en_US): Allows existing customers to update an existing order and it creates the required relationship records for Movement.
8. In the Vlocity CMT Administration tab under EPC Jobs, run the following jobs in the sequence below:
    
    - [Create Default Pricing Variables and Bindings](https://help.salesforce.com/s/articleView?id=ind.comms_create_default_pricing_variables_and_bindings.htm&language=en_US) -- Creates default pricing variables and bindings in a fresh installation or an upgraded org.
    - [Install Default Vlocity Objects and Layouts](https://help.salesforce.com/s/articleView?id=ind.comms_install_default_vlocity_objects_and_layouts.htm&language=en_US): Installs or restores the default Vlocity objects and layout for object classes. Click Next twice, wait for the import to finish, click Done, and close the DataPacks tab.
    - [Install Default Pricing Plan Data](https://help.salesforce.com/s/articleView?id=ind.comms_install_default_pricing_plan_data.htm&language=en_US) -- Installs or restores the default Vlocity objects and layout for object classes, including Object class, Object layout, UI facet, and UI section.
        
        For more information about pricing plans, see [Enabling the Pricing Plan Service](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_enabling_the_pricing_plan_service_662924.htm&language=en_US).
    - [Create Default Time Policy](https://help.salesforce.com/s/articleView?id=ind.comms_create_default_time_policy.htm&language=en_US) -- Creates a default time policy with start policy as purchase date and end policy as the end of plan duration.
9. Create a custom notification record for CMEbatchJob API:
    
    - From Setup, in the **Quick Find** box, enter Notification Builder..
    - Under **Notification Builder**, Click **Custom Notifications**.
    - Click **New**.
    - In the Custom Notification Name field, enter CMEbatchJob.
    - In the API Name field, enter CMEbatchJob.
    - For Supported Channels, select **Desktop** and **Mobile**.
    - Click **Save**.
10. Create a custom notification record for BulkNotifications API:
    
    - From Setup, in the **Quick Find** box, enter Notification Builder..
    - Under **Notification Builder**, Click **Custom Notifications**.
    - Click **New**.
    - In the Custom Notification Name field, enter BulkNotifications.
    - In the API Name field, enter BulkNotifications.
    - For Supported Channels, select **Desktop** and **Mobile**.
    - Click **Save**.
11. Add a CMT.BypassTriggerClassCheck custom trigger:
    
    - From Setup, in the **Quick Find** box enter Custom Settings.
    - Click **Custom Settings**. The Custom Settings page appears.
    - Navigate to Trigger Setup.
    - Next to Trigger Setup, click **Manage**. The Custom Setting page for the Trigger Setup appears.
    - Click **New**. The **Trigger Setup Edit** page appears.
    - In the Name field, enter **CMT.BypassTriggerClassCheck**.
    - Select **TriggerOn**.
    - Click **Save**.
12. Run diagnostics to check if your configuration settings are correct:
    
    - From the App Launcher, click **Vlocity CMT Administration**.
    - Under **Diagnostics**, select **Check Configurations Settings**.
    - Click **Check**.
    - Review the results and make any necessary adjustments. If any items are highlighted in red, follow the on-screen instructions to troubleshoot.
        
        To modify settings, return to the dashboard, and, under **Custom Settings**, click **CPQ Configuration Setup**.
13. If your org uses Shield Platform Encryption, re-enable encryption on the **Opportunity Name** field.
    
    - From Setup, in the **Quick Find** box, enter Encryption Policy.
    - Click **Encrypt Fields**.
    - Click **Edit**.
    - Under the Opportunity object, select **Opportunity Name** and click **Save**.
14. To set up the Vlocity Product Designer, see Configure Vlocity Product DesignerConfigure Vlocity Product Designer for ​Salesforce Industries Communications, Media, and Energy Spring '22 (Install).
15. To set up the Vlocity Pricing Designer, see [Configure Pricing DesignerConfigure Pricing Designer Spring '22 (Install)](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_pricing_designer_spring22install__122087.htm&release=264.0.0&type=5 "This topic contains configuration steps for the Salesforce Industries Pricing Designer. Salesforce Industries Pricing Designer is the next-generation pricing administration application. It provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.").
16. To deploy Industries CPQ in LWC.
    
    - For an org with OmniStudio Disabled: See [Deploy Industries CPQ in LWC with OmniStudio Disabled](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_disabled.htm&language=en_US)
    - For an org with OmniStudio Enabled: See [Deploy Industries CPQ in LWC with OmniStudio Enabled](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&language=en_US)
17. To set up bulk replacement for Change of Plans, see [Configure Bulk Processing](https://help.salesforce.com/s/articleView?id=ind.comms_configure_bulk_processing_for_change_of_plans.htm&release=264.0.0&type=5 "To replace offers in bulk, you must add a custom metadata type for ListToObjects. Otherwise, sales agents see \"Bulk Replace\" errors when they use the change of plans feature to replace offers in bulk.").
18. For Vlocity Contract Life Cycle Management (CLM), see Post-Install Steps for Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy Spring '22.
19. For Order Management, see Post-Install Steps for Industries Order Management Spring '22.

Once the post-install steps are completed, you can begin setting up the ​Salesforce Industries Communications, Media, and Energy application by defining products, pricing, and rules in the shared catalog. For more information, see [Communications, Media, and Energy Admin Guide](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_and_epc.htm&language=en_US).