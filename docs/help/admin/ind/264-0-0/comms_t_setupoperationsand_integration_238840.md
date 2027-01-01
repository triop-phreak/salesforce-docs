---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d49497f1cb8fc7dbdf236af1db48a2a1bd0eb06cc56a722bcf4338809dd214d9
title: Setup, Operations, and Integration for Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_setupoperationsand_integration_238840.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_setupoperationsand_integration_238840.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 213fa729bc397dd62714116974328939b1933b20a731f7cb0cd87182dda38f53
description: These topics give developers a diverse range of technical information, including the setup and configuration of development environments as well as creating integration logic to fulfillment systems. In order to create integration logic, a set of REST APIs is also available to support developers.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Setup, Operations, and Integration for Order Management

These topics give developers a diverse range of technical information, including the setup and configuration of development environments as well as creating integration logic to fulfillment systems. In order to create integration logic, a set of REST APIs is also available to support developers.

- **[Large Order Optimization in Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_large_order_optimization_in_order_management_238900.htm&release=264.0.0&type=5)**  
    If your org handles mostly large business to business orders with long process lifetimes, you can take some steps to optimize Order Management for those orders.
- **[Installing Custom Order Management Extensions](https://help.salesforce.com/s/articleView?id=ind.comms_t_installing_custom_order_management_extensions_239103.htm&release=264.0.0&type=5)**  
    Project teams can develop custom integration adapters, auto tasks, and other code required by a customer, and then deploy this code to different environments: DEV, SIT, UAT, and others.
- **[View the Order Management Custom Settings](https://help.salesforce.com/s/articleView?id=ind.comms_t_view_the_order_management_custom_settings_239148.htm&release=264.0.0&type=5)**  
    Order Management has many custom settings that enhance the way it operates and performs. To see the list of custom settings, follow the instructions on this page.
- **[List and Description of Order Management Custom Settings](https://help.salesforce.com/s/articleView?id=ind.comms_t_list_and_description_of_order_management_custom_settings_239181.htm&release=264.0.0&type=5)**  
    Order Management has many custom settings that enhance the way it operates and performs. This table gives a quick description of each one.
- **[Order Management Plus Only: Set Dataraptors to be Synced to OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plus_onlyset_dataraptors_to_be_synced_to_om_plus_239744.htm&release=264.0.0&type=5)**  
    When you create a new DataRaptor bundle, it's automatically set to be synced from Salesforce to OM Plus. You change that setting by clearing the **OMplus Enabled** box. If you're not sure which ones need to be synced, then you can run a script to sync them all.
- **[Using Order Management Plus Custom Adapters in Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_t_using_order_management_plus_custom_adapters_in_catalog_239784.htm&release=264.0.0&type=5)**  
    Once a custom integration adapter or auto task implementation is deployed to Kubernetes, you can use it in the catalog.
- **[OM Plus: Send Details to Sumo Logic if OM Plus is Not Operational](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plussend_details_to_sumo_logic_if_om_plus_is_not_operational_239889.htm&release=264.0.0&type=5)**  
    You can have OM Plus send automatic alerts to Sumo Logic whenever OM Plus changes from operational to any other state. The alerts include information about what caused the downtime.
- **[Deploying Vlocity Order Management Plus to a System Integration Test Environment](https://help.salesforce.com/s/articleView?id=ind.comms_t_deploying_vlocity_order_management_plus_to_a_system_integration_testenvironment_239993.htm&release=264.0.0&type=5)**  
    To deploy Industries Order Management Plus to a System Integration Test environment:
- **[OM Plus: Test the Performance of SQL Queries](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plustest_the_performance_of_sql_queries_240019.htm&release=264.0.0&type=5)**  
    Test your SQL queries in Order Management Plus databases to see if they are working or need further optimization.
- **[Add Required Indexes for Industries Order Management Implementations](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_required_indexes_for_industries_order_managementimplementations_240089.htm&release=264.0.0&type=5)**  
    If your organization has, or expects to have, more than 200K records of an object in the **Required Indexes** table, you should add the required indexes to support them.
- **[Enable Complex Conditions in Custom Settings](https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_complex_conditions_in_custom_settings_240121.htm&release=264.0.0&type=5)**  
    From Spring '21 and later, complex conditions are enabled by default, so you don't need to create the custom setting described in this topic. For earlier releases than Spring '21, you must create the custom setting.
- **[Order Management Standard: Automatic Purging of Orchestration Data](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardautomatic_purging_of_orchestration_data_240173.htm&release=264.0.0&type=5)**  
    Administrators in OM Standard can schedule jobs in Order Management to automatically purge old orchestration data from the records. You can set how often the data is purged, how old data should be before being purged, and other details.
- **[Configuring OM and OM Plus Interfaces](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_om_and_om_plus_interfaces_240345.htm&release=264.0.0&type=5)**  
    Once the upgrade or installation package has been installed, you must ensure that the OM and OM Plus interfaces are configured correctly. You can do so from the XOM Administration panel.
- **[Order Management LWC Components](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_lwc_components_240377.htm&release=264.0.0&type=5)**  
    Order Management includes tailored LWC components that you can add to various pages in your org, such as a Record page or Home page. Some LWC components are already added to the layout by default, but some you'll need to add yourself.
- **[Set Up Record Pages for Industries Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_lightning_component_to_a_record_page_240515.htm&release=264.0.0&type=5)**  
    Get your Order Management viewing preferences just right by using the Lightning App Builder to add and arrange Lightning components in your Record page.
- **[OM Standard: Request and Response Data Storage](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardrequest_and_response_data_storage_240562.htm&release=264.0.0&type=5)**  
    When a callout's Request and Response fields contain too much data, database performance slows down. To avoid that issue, you can instead have Order Management store request and response data in a big object, somewhere else, or not store it at all.
- **[OM Standard: Configure Request and Response Storage in Custom Settings](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardconfigure_request_and_response_storage_in_custom_settings_240602.htm&release=264.0.0&type=5)**  
    The **OrchestrationItemLog** custom setting sets whether and where orchestration item requests and responses are stored. To reduce load on the database, you can set the custom setting to "BigObject" or "Off", or set a different value to store the information somewhere else.
- **[Verify That the OM Plus Administration Screen Appears Properly](https://help.salesforce.com/s/articleView?id=ind.comms_t_verify_that_the_om_plus_administration_screen_appears_properly_240676.htm&release=264.0.0&type=5)**  
    If the OM Plus Administration screen doesn't appear, or shows errors, report it to Salesforce Customer Support (they might ask for a screen shot, or for you to share your screen).
- **[Synchronize with OM Plus and check the status](https://help.salesforce.com/s/articleView?id=ind.comms_t_synchronize_with_om_plus_and_check_the_status_240698.htm&release=264.0.0&type=5)**  
    The Vlocity XOM Administration panel contains controls that allow you to administrate OM Plus.
- **[Verify that the OM+ Status job is scheduled](https://help.salesforce.com/s/articleView?id=ind.comms_t_verify_that_the_omstatus_job_is_scheduled_240732.htm&release=264.0.0&type=5)**  
    After you've verified that OM Plus is properly connected to Salesforce, ensure that two custom settings have been set properly. This job is also known as the OM + Status job.
- **[Settings for Order Management Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_settings_for_order_management_permission_sets_and_permission_set_groups_240769.htm&release=264.0.0&type=5)**  
    For some Order Management permission sets and permission set groups, you must configure additional settings for the right object access to be granted, or to avoid issues.
- **[Upgrading OM: Activate or Delete OMStdBundleActivationBackCompatibility](https://help.salesforce.com/s/articleView?id=ind.comms_t_upgrading_omactivate_or_delete_omstdbundleactivationbackcompatibility_240804.htm&release=264.0.0&type=5)**  
    Depending on which release you've upgraded from, you must either activate or delete this bundle from the Custom Settings. If you've been directed to this page, then follow the appropriate instructions. Otherwise, you can ignore this page.