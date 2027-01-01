---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8844910798d032c685cdd47a82f6ae279c88aea4032a1849f3373f8358d9dd90
title: Deploy Advertising Sales Management Winter '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_spring_23_to_winter_24.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_spring_23_to_winter_24.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc5ba22b3aa867000aef448595b415d8013fdd116a6bf618a9f9865d214ed5b9
description: If you're performing a deployment of this older version of Advertising Sales Management, follow these steps.
products:
  - Media
release: "264"
---
# Deploy Advertising Sales Management Winter '24

If you're performing a deployment of this older version of Advertising Sales Management, follow these steps.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Winter '24 is an older version of Advertising Sales Management. To install the latest version, see the current installation instruction for Advertising Sales Management.

Before you begin:

- Contact Salesforce Support and request a reference org for Media Cloud Business Apps. When the org is ready, use it as the source org for your migration.
- Ensure that your target already has Salesforce Industries Communications, Media, and Energy Advertising Sales Management installed and that all the required post-install steps have been completed in the org.
- Use, customize, and analyze the workflows in your Advertising Sales Management source org.
- Analyze and understand the potential impact of Advertising Sales Management components and workflows in the target org.
- If the target org uses a different product model, understand how to customize the workflows to use that product model.
- Consider any other configurations or functionality in the target org that could cause issues in migrating the components or using the workflows after migration.

To migrate your Advertising Sales Management org to an org running the Salesforce Industries Communications, Media, and Energy Winter '24 release, complete the following steps:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note If your org has OmniStudio on core licenses added, then ensure that you turn off the following OmniStudio Settings (under Setup) in your org:

- OmniStudio Metadata
- Standard OmniStudio Runtime
- Omnistudio Data Mapper Versioning

1. [Prepare Your Target Org for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_prepare_your_target_org.htm&release=264.0.0&type=5 "Before you can migrate Advertising Sales Management Winter '24 from your trial org to your target org, as a System Administrator, you must first prepare your target org.").
2. [Migrate Unmanaged Components to your Target Org for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_unmanaged_components_to_your_target_org.htm&release=264.0.0&type=5 "When you are ready to move the components of Advertising Sales Management Winter '24 from the trial org to a target org, use IDX Workbench to begin the migration.").
3. [Update Record Type Settings for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_update_profile_settings.htm&release=264.0.0&type=5 "Update the profile settings for your System Administrator profile to display specific standard record types for Opportunities.") for the Accounts, Opportunities, and Quotes objects.
4. [Assign Lightning Pages in Your Target Org for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_assign_lightning_pages_in_your_target_org.htm&release=264.0.0&type=5 "A Lightning record page is a collection of several components within a single web page. You must manually assign the correct Lightning page to the Media Channel, Opportunity, Quote, and Contract objects to make sure that each object has its unique record page and to fully leverage the features of Advertising Sales Management.").
5. [Assign Page Layouts in Your Target Org for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_assign_page_layouts_in_your_target_org.htm&release=264.0.0&type=5 "Page layouts define the fields, standard custom buttons, and related lists that a user can view and edit while entering data for a specific object. Assign page layouts for certain objects to fully leverage the features of Advertising Sales Management.").
6. [Assign the Language Field Picklist to English for Advertising Sales Management Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_assign_the_language_field_picklist_to_english.htm&release=264.0.0&type=5 "As part of migrating your Advertising Sales Management Winter '24 org, ensure that English has been selected as the default value for the master picklist. You can do this from the Object Manager.").
7. [Generate an Ad Server Advertiser ID](https://help.salesforce.com/s/articleView?id=ind.media_asm_generate_an_ad_server_advertiser_id.htm&release=264.0.0&type=5 "When you create an account in Advertising Sales Management, you must generate an Adserver Advertiser ID to complete the orchestration process.").
8. (Optional) [Disable Bulk Attribute Updates for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_disable_bulk_attribute_updates.htm&release=264.0.0&type=5 "In an Advertising Sales Management org running the Salesforce Industries Communications, Media, and Energy 242.7 release or later, bulk attribute updates are enabled by default. With this feature, you can update multiple attributes for a single placement at a time.").
9. [Run the Generate Compile Data EPC Jobs](https://help.salesforce.com/s/articleView?id=ind.comms_epc_generate_compile_data.htm&language=en_US).
10. Ensure that the IsGridPaginationEnabled Custom Setting is present in your org under **Setup**. If IsGridPaginationEnabled is not present in your org, then migrate this custom setting.