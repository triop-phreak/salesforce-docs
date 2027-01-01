---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06a6c4c89bc593b056fb543bb07431712eb057ccdd50082dc7e7fee95c1c123a
title: Post Install Steps for Industries Order Management Spring '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/post_install_steps_for_industries_order_management_spring_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.post_install_steps_for_industries_order_management_spring_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d11e23164516251073645787e621a4a9b4c78b45fb0109898d391b642d95697a
description: This topic is for customers who have never before installed Salesforce Industries Communications, Media, and Energy Order Management.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post Install Steps for Industries Order Management Spring '23

This topic is for customers who have never before installed Salesforce Industries Communications, Media, and Energy Order Management.

If you are ​upgrading​​ from a previous version of Salesforce Industries Communications, Media, and Energy Order Management, see one of the following topics instead of the steps on this page:

- [Post Upgrade Steps for Order Management Spring '23](https://help.salesforce.com/s/articleView?id=ind.post_upgrade_steps_for_order_management_spring_23.htm&release=264.0.0&type=5 "Customers upgrading to Industries Order Management must follow some steps to get Order Management working as expected. Except when noted otherwise, these steps are valid for both OM Standard and OM Plus environments.")
- [Post Upgrade Steps for Order Management Winter '23](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_post_upgrade_steps_for_order_management_winter__23.htm&release=264.0.0&type=5 "Customers upgrading to Industries Order Management must follow some steps to get Order Management working as expected. Except when noted otherwise, these steps are valid for both OM Standard and OM Plus environments.")
- [Post Upgrade Steps for Order Management Summer '22](https://help.salesforce.com/s/articleView?id=ind.comms_post_upgrade_steps_for_order_management_summer__22.htm&release=264.0.0&type=5 "Customers upgrading to Industries Order Management must follow some steps to get Order Management working as expected. Except when noted otherwise, these steps are valid for both OM Standard and OM Plus environments.")
- [Post Upgrade Steps for Order Management Spring '22](https://help.salesforce.com/s/articleView?id=ind.comms_t_post_upgrade_steps_for_order_management_spring22_139574.htm&release=264.0.0&type=5 "Customers upgrading to Industries Order Management must follow some steps to get Order Management working as expected. Except when noted otherwise, these steps are valid for both OM Standard and OM Plus environments.")

Industries Order Management (also called Industries OM) is installed when you install the Communications, Media and Energy managed package. However, after you have installed the Communications, Media, and Energy package, you must perform additional steps to set up Industries OM.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Before you begin the post-install steps for Industries OM, you must install the Salesforce Industries Communications, Media, and Energy managed package and complete the post-install steps. See: [Installing the ​Salesforce Industries Communications, Media, and Energy Applications Package](https://help.salesforce.com/s/articleView?id=ind.comms_installing_the__salesforce_industries_communications__media__and_energy_applications_package.htm&release=264.0.0&type=5 "Steps for installing the CME package.")

After installing Industries OM, you can then build your technical product catalog, order decomposition rules, and orchestrations.

​**Customers using OM Plus:​​** Work with Salesforce Customer Support to help make sure that you're on the right track throughout the process.

- [Configuring OM and OM Plus Interfaces](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_om_and_om_plus_interfaces_240345.htm&language=en_US)
- [Applying Record Types and Page Layout Assignments for OM Fall '19 and Later](https://help.salesforce.com/s/articleView?id=ind.comms_t_applying_record_types_and_page_layout_assignments_for_om_fall19_andlater_102141.htm&language=en_US)
- [Creating a Remote Site Setting for the Callout](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_remote_site_setting_for_the_callout_101304.htm&language=en_US)
- [Enabling Triggers for Order Management Fall '19 and Later](https://help.salesforce.com/s/articleView?id=ind.comms_t_enabling_triggers_for_order_management_fall19_and_later_102192.htm&language=en_US)
- Order Management Plus Only: [Verifying that Order Management Plus is Working with Salesforce](https://help.salesforce.com/s/articleView?id=ind.comms_t_verifying_that_order_management_plus_is_working_with_salesforce_240673.htm&language=en_US)
    
    Order Management Plus only: As a test, submit an order from Salesforce to OM Plus. The test order validates connectivity to all downstream systems (API gateways, ESBs, point connections, and so on), and communication back to Salesforce. After you have sent a successful test order, the installation is finished.