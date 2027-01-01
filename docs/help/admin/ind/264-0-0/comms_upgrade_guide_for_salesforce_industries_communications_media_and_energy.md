---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7ce7f67578d095f96b800102e1b3faa03983ca8f5b27544751b36ca911e9e25
title: Upgrade Guide for ​Salesforce Industries Communications, Media, and Energy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_upgrade_guide_for_salesforce_industries_communications_media_and_energy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_guide_for_salesforce_industries_communications_media_and_energy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dbfd48eac72d0da0074ac219c83e5a7517df4c46102ef05157a55fad9c4c2b1
description: This guide includes instructions for preparing to upgrade and for upgrading Salesforce Industries Communications, Media, and Energy (CME). It includes post-installation steps for CME, Contract Lifecycle Management, and Order Management.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Upgrade Guide for ​Salesforce Industries Communications, Media, and Energy

This guide includes instructions for preparing to upgrade and for upgrading Salesforce Industries Communications, Media, and Energy (CME). It includes post-installation steps for CME, Contract Lifecycle Management, and Order Management.

- **[Automatic Upgrades](https://help.salesforce.com/s/articleView?id=ind.comms_automatic_upgrades.htm&release=264.0.0&type=5)**  
    Starting in Spring ‘24, we've added the Communications, Media, and Energy & Utilities (CME) managed package to the automatic upgrade process. This process aligns with the Salesforce seasonal release cycle, where new features are delivered three times a year (Summer, Winter, and Spring). With automatic upgrades, you also get early access to upcoming releases in your sandbox preview environment.
- **[Upgrade Communications, Media, and Energy Applications Package to Winter '26](https://help.salesforce.com/s/articleView?id=ind.comms_cme_upgrade_communications_media_and_energy_applications_package_to_winter_26.htm&release=264.0.0&type=5)**  
    Use the instructions in these topics to upgrade any release of Industries CME since Winter '18 directly to Winter '26. If you’re looking for installation links for previous versions, contact Salesforce Customer Support for help.
- **[Configure Vlocity Product Designer for ​Salesforce Industries Communications, Media, and Energy (Upgrade)](https://help.salesforce.com/s/articleView?id=ind.comms_configure_product_designer_for_cme_upgrade__2.htm&release=264.0.0&type=5)**  
    To use the Product Designer, complete the required configuration steps. The Product Designer provides a unified user experience with improved efficiency and agility to launch products quickly to market, giving both business and IT users access to all the product management capabilities they need.
- **[Configure Vlocity Pricing Designer (Upgrade)](https://help.salesforce.com/s/articleView?id=ind.comms_configure_vlocity_pricing_designer__upgrade_.htm&release=264.0.0&type=5)**  
    To use the Vlocity Pricing Designer, assign a page layout, rename the Promotion tab, and verify the pricing tabs are visible. The Vlocity Pricing Designer provides a unified user experience with improved efficiency and agility to create and maintain product pricing, promotions, and associated rules, giving both business and IT users access to the pricing management capabilities they need.
- **[Configure Bulk Processing](https://help.salesforce.com/s/articleView?id=ind.comms_configure_bulk_processing_for_change_of_plans.htm&release=264.0.0&type=5)**  
    To replace offers in bulk, you must add a custom metadata type for ListToObjects. Otherwise, sales agents see "Bulk Replace" errors when they use the change of plans feature to replace offers in bulk.
- **[Post-Upgrade Steps for Digital Commerce](https://help.salesforce.com/s/articleView?id=ind.comms_post_upgrade_steps_for_digital_commerce.htm&release=264.0.0&type=5)**  
    To help prevent excess consumption of storage, clear all records from the CachedAPIResponse\_\_c table after every major upgrade.
- **[Post Upgrade Steps for Order Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.post_upgrade_steps_for_order_management_winter_24.htm&release=264.0.0&type=5)**  
    Customers upgrading to Industries Order Management must follow some steps to get Order Management working as expected. Except when noted otherwise, these steps are valid for both OM Standard and OM Plus environments.