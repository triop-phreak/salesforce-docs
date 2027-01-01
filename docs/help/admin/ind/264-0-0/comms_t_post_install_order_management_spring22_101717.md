---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0090e33c87687067a89165e352c6fb0f79f7e46c57a197c4bcd96e1a155fa2b9
title: Post-Install Steps for Industries Order Management Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_post_install_order_management_spring22_101717.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_post_install_order_management_spring22_101717.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c56561bd4db8afbadf741bf8108aac0eb5506913498e641313d08dca18347aea
description: This topic is for customers who have never before installed Salesforce Industries Communications, Media, and Energy Order Management.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post-Install Steps for Industries Order Management Spring '22

This topic is for customers who have never before installed Salesforce Industries Communications, Media, and Energy Order Management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

If you are _upgrading_ from a previous version of Salesforce Industries Communications, Media, and Energy Order Management, see one of the following topics instead of the steps on this page:

- [Post Upgrade Steps for Industries Order Management Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_t_post_upgrade_steps_for_order_management_spring22_139574.htm&release=264.0.0&type=5 "Customers upgrading to Industries Order Management must follow some steps to get Order Management working as expected. Except when noted otherwise, these steps are valid for both OM Standard and OM Plus environments.")
- [Post-Upgrade Steps for Industries Order Management Summer '21](https://help.salesforce.com/s/articleView?id=ind.comms_t_post_upgrade_steps_for_industries_ordermanagementsummer21_139996.htm&language=en_US)

Order Management is installed when you install the Vlocity Communications, Media and Energy managed package. However, after you have installed the Salesforce Industries Communications, Media, and Energy package, you must perform additional steps to set up Order Management. If you are using Order Management Plus, then an upgrade is also required in addition to the managed package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Before you begin the post-install steps for Order Management, you must install the Communications, Media, and Energy managed package and complete the post-install steps. See Installing the ​Salesforce Industries Communications, Media, and Energy Applications Package.

After your Order Management application is installed, you can then build your technical product catalog, order decomposition rules, and orchestrations.

To complete your installation, follow the instructions on the pages listed here. Customers using OM Plus: Work with Salesforce Customer Support to help make sure that you're on the right track throughout the process.

- [Configuring OM and OM Plus Interfaces](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_om_and_om_plus_interfaces_240345.htm&language=en_US)
- [Applying Record Types and Page Layout Assignments for OM Fall '19 and Later](https://help.salesforce.com/s/articleView?id=ind.comms_t_applying_record_types_and_page_layout_assignments_for_om_fall19_andlater_102141.htm&language=en_US)
- [Creating a Remote Site Setting for the Callout in OM Fall '19 and Later](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_remote_site_setting_for_the_callout_in_om_fall19_andlater_102342.htm&language=en_US)
- [Enabling Triggers for Order Management Fall '19 and Later](https://help.salesforce.com/s/articleView?id=ind.comms_t_enabling_triggers_for_order_management_fall19_and_later_102192.htm&language=en_US)
- [Install Cards for Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_install_cards_for_order_management.htm&language=en_US)
- [Running the Update Orchestration Queues Counters Job for OM Fall '19 and Later](https://help.salesforce.com/s/articleView?id=ind.comms_t_running_the_update_orchestration_queues_counters_job_for_om_fall19_andlater_102638.htm&language=en_US)
- [OM Standard Only: Enable Custom Setting to Allow Orchestration Items to be Processed Later](https://help.salesforce.com/s/articleView?id=ind.comms_om_standard_only__enable_custom_setting_to_allow_orchestration_items_to_be_processed_later.htm&language=en_US)
- [OM Standard Only: Schedule the Future-Dated Task Job](https://help.salesforce.com/s/articleView?id=ind.comms_om_standard_only__schedule_the_future_dated_task_job.htm&language=en_US)
- [Add Required Indexes for Industries Order Management Implementations](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_required_indexes_for_industries_order_managementimplementations_240089.htm&language=en_US)
- Order Management Plus only: [Verifying that Order Management Plus is Working with Salesforce](https://help.salesforce.com/s/articleView?id=ind.comms_t_verifying_that_order_management_plus_is_working_with_salesforce_240673.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Order Management Plus only: As a test, submit an order from Salesforce to OM Plus. The test order validates connectivity to all downstream systems (API gateways, ESBs, point connections, and so on), and communication back to Salesforce. After you have sent a successful test order, the installation is finished.