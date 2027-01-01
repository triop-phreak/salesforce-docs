---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 645c242ab69d193ebed4efd98bea2eeba00a446847d26078666a11fbd3a6e247
title: Installing Consumer Goods Cloud Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_managed_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_managed_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2a1dbf5fc1998b6f5fbbb30dec905123bceebf8f6fbafde8641f0d664c3147c
description: Consumer Goods Cloud deployment comprises two managed packages - Consumer Goods Cloud Mobile Sync and Consumer Goods Cloud. These packages provide capabilities of the offline mobile app as well as online such as advance master data and penny-perfect pricing.
products:
  - Consumer Goods
release: "264"
---
# Installing Consumer Goods Cloud Managed Packages

Consumer Goods Cloud deployment comprises two managed packages - Consumer Goods Cloud Mobile Sync and Consumer Goods Cloud. These packages provide capabilities of the offline mobile app as well as online such as advance master data and penny-perfect pricing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

The Consumer Goods Cloud managed packages are part of the Enhanced Model.

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Before you install to production, we recommend that you install Retail Execution packages on sandbox and then test the org.

1. **[Pre-Installation Tasks for Consumer Goods Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_install_managed_packages_prereqs.htm&release=264.0.0&type=5)**  
    Before you install the managed packages, enable Translation Workbench, Retail Execution, and Apex Approval Lock.
2. **[Install Consumer Goods Cloud Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_install_managed_packages.htm&release=264.0.0&type=5)**  
    Steps to install the latest Consumer Goods Cloud Mobile Sync and Consumer Goods Cloud Managed packages.
3. **[Post-Installation Tasks for Consumer Goods Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_install_managed_packages_postreqs.htm&release=264.0.0&type=5)**  
    After you install the managed packages, assign permission sets and upload files to Salesforce.
4. **[Final Configuration Steps for Retail Execution (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_final_configuration_steps.htm&release=264.0.0&type=5)**  
    Perform recommended enhancements to a few standard objects, enable supervisors to schedule specific personnel for visits, and make it possible to share visits so others can see them.
5. **[Batch Processing for Consumer Goods Cloud Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_retail_concept_admin_batch_processing.htm&release=264.0.0&type=5)**  
    To fulfill business processes, run the batch processes available with the Consumer Good Cloud managed package. These batch processes require that the master data be loaded into the system. You can run a batch job manually, and you can use the settings to customize the process.
6. **[Set Up Retail Execution Users (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_set_up_your_users.htm&release=264.0.0&type=5)**  
    Users in your company perform different sets of activities. You can broadly divide your users into three groups: admins, supervisors, and reps. For your users to be able to perform their day-to-day activities, give them permission and access to the appropriate groups.
7. **[Set Up the Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_setup_cg_offline_app.htm&release=264.0.0&type=5)**  
    Field reps use Consumer Goods Cloud offline mobile app to record data while executing visits, even when they’re offline. You can customize the app by using Visual Studio based Modeler for Consumer Goods Cloud. Use the Sync Management app to configure how data gets synced with Salesforce.