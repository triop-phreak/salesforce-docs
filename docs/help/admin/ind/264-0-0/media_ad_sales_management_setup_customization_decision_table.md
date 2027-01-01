---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93641344a9e4d14c398205b7353563ff14ec51a788e9695766203b6468c036ef
title: Media Plan Customizations with Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e7aef036547dddda4c2f2d71751c7c70057e69afc1254ae1a47697e21775c0f
description: Advertising Sales Management provides a reference implementation for how admins can use decision tables to control two aspects of the ad placements in media plans that media planners and sales reps are working on and ad operations specialists have created for amended orders. First, decision tables decide which quick actions are available for ad placements on the Ad Placement table in media plans and which tabs are available on the Line Item Configuration panel that are available for ad placements. Second, decision tables decide the settings of the Line Item tab on the Line Item Configuration panel for ad placements in media plans. The controls of what to display are completely dependent on the media plan's configuration and ad placement's inherited product configuration such as product family, product type, and whether products are configurable during sale.
products:
  - Media
release: "264"
---
# Media Plan Customizations with Decision Tables

Advertising Sales Management provides a reference implementation for how admins can use decision tables to control two aspects of the ad placements in media plans that media planners and sales reps are working on and ad operations specialists have created for amended orders. First, decision tables decide which quick actions are available for ad placements on the Ad Placement table in media plans and which tabs are available on the Line Item Configuration panel that are available for ad placements. Second, decision tables decide the settings of the Line Item tab on the Line Item Configuration panel for ad placements in media plans. The controls of what to display are completely dependent on the media plan's configuration and ad placement's inherited product configuration such as product family, product type, and whether products are configurable during sale.

- **[Media Plan Customization Decision Table Hierarchy and CSV Files](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_csv.htm&release=264.0.0&type=5)**  
    Before admins create decision tables to control the quick actions for ad placements and the Line Item Configuration settings in media plans, the admins must prepare of set of .csv files that drive the configuration of the decision tables.
- **[Create Decision Tables for Media Plan Customizations](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_create.htm&release=264.0.0&type=5)**  
    Admins must create the decision tables that drive the behavior of media plans. There is a parent decision table and a set of child decision tables. The source data or the rules of the decision tables are configured by uploading each decision tables respective .csv files.
- **[Things to Know While Working with Reference Advertising Sales Management Decision Tables](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_terms.htm&release=264.0.0&type=5)**  
    After admins have configured the reference decision tables, they must familiarize themselves with some of the key terms an concepts that they come across will working with decision tables.
- **[How Decision Tables Work with Media Plans](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_understand.htm&release=264.0.0&type=5)**  
    The decision table-based reference implementation to ensures that the quick action availability and the Line Item Configuration panel setting for ad placements are driven by the configuration of media plans and ad placements.
- **[Examples of Customizing Reference Advertising Sales Management Decision Tables](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_example.htm&release=264.0.0&type=5)**  
    The reference decision tables provided with Advertising Sales Management come with a set of rules that control the configuration of ad placements in media plans. You can extend the default rules or add new rules based on your company's requirements.
- **[Customize Decision Tables to Set Maximum Duration and Skippability](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_maxdur_skip.htm&release=264.0.0&type=5)**  
    Update the ASM Draft FieldConfig Rules and ASM Draft Amend FieldConfig Rules lookup tables to limit the visibility of the Max Duration and Skippable to Video and Audio products.