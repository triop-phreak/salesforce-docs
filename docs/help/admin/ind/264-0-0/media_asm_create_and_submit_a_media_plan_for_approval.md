---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34974f83e46aeb3b2aa75468c4ab21246409b26a1230127c1a36d47b07497a11
title: Create and Submit a Media Plan for Approval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_and_submit_a_media_plan_for_approval.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_and_submit_a_media_plan_for_approval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0deb74dfd4b386d1c5ab60bc09bd59f8e7f871f46947cafde61466d7d3693266
description: Create a media plan to organize your ad sales process in Advertising Sales Management. Submit the media plan quote for approval before generating the order.
products:
  - Media
release: "264"
---
# Create and Submit a Media Plan for Approval

Create a media plan to organize your ad sales process in Advertising Sales Management. Submit the media plan quote for approval before generating the order.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you begin, be sure that you've created an ad sales opportunity first. See [Create a Media Opportunity](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_opportunity.htm&release=264.0.0&type=5 "The first step in the order capture flow is to create an opportunity in Advertising Sales Management. An opportunity represents a pending deal. After you create an opportunity, you can create a media plan and submit the quote for approval.").

1. From the Service Home, navigate to **Accounts** and select the account for which you want to create a new media plan.
2. Go to **Opportunities**.
3. From the list, click the opportunity for which you want to create a media plan.
4. Click **Create Media Plan**.
5. In the Media Plan Details page, enter the Plan Name, Plan Budget, Start Date, and End Date, and click **Next**.
6. Add placements to your media plan. Follow the instructions for the type of ad placement you wish to add to the plan.

- **[Add Digital Ad Placements to Your Media Plan](https://help.salesforce.com/s/articleView?id=ind.media_asm_digital_add_digital_media_ad_placements_to_your_media_plan.htm&release=264.0.0&type=5)**  
    Use the Digital tab in the Create Media Plan workflow in Advertising Sales Management to add digital ad placements to your media plan.
- **[Add Print Ad Placements to Your Media Plan](https://help.salesforce.com/s/articleView?id=ind.media_asm_print_add_print_media_ad_placements_to_your_media_plan.htm&release=264.0.0&type=5)**  
    Use the Print tab in the Create Media Plan workflow in Advertising Sales Management to add print ad placements to your media plan.
- **[Add TV Placements to Your Media Plan](https://help.salesforce.com/s/articleView?id=ind.media_asm_add_tv_placements_to_your_media_plan.htm&release=264.0.0&type=5)**  
    Use the TV tab to add TV placements to your media plan.
- **[Add Radio Ad Placements to Your Media Plan](https://help.salesforce.com/s/articleView?id=ind.media_asm_add_radio_ad_placements.htm&release=264.0.0&type=5)**  
    Use the Radio tab in the Create Media Plan workflow in Advertising Sales Management to add print ad placements to your media plan.
- **[Bulk Update TV and Radio Ad Placements in the Spot Calendar](https://help.salesforce.com/s/articleView?id=ind.media_asm_perform_bulk_updates_in_the_spot_calendar_for_your_tv_and_radio_placements.htm&release=264.0.0&type=5)**  
    With the spot calendar, you can select and update ad spots for your TV and radio placements in your media planning grid.
- **[Modify a Media Plan Using Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_modify_media_campaign.htm&release=264.0.0&type=5)**  
    In Advertising Sales Management, you can modify a media plan that is currently running on the ad server by either updating an existing media placement or adding a new media placement.
- **[Create a Media Plan with Line Items Imported from a CSV File](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_a_media_plan_imported_from_a_csv_file.htm&release=264.0.0&type=5)**  
    In the Configure Media Plan workflow, you can import multiple media plan placements in Advertising Sales Management from a CSV file.
- **[Save Media Placement Line Items as a Template](https://help.salesforce.com/s/articleView?id=ind.media_asm_save_media_placement_line_items_as_a_template.htm&release=264.0.0&type=5)**  
    From the Create Media Plan workflow, you can save the media placements as a template. Use the saved template to import media placements for subsequent media plans.
- **[Create a Media Plan Using Line Items Imported from a Template](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_a_media_plan_imported_from_a_template.htm&release=264.0.0&type=5)**  
    Learn how to import ad placements in Advertising Sales Management from a previously saved template.
- **[Update Quote Context ID on Browser Refresh in Create Media Plan](https://help.salesforce.com/s/articleView?id=ind.media_asm_update_quote_context_id_on_browser_refresh_in_create_media_plan.htm&release=264.0.0&type=5)**  
    In the Create Media Plan flow, when you enter the details on the Add & Configure Media Placement page and click **Next**, a quote is created and you’re directed to a page to configure the line items on the Grid. However, if the browser page is refreshed during line item configuration, you’re prompted to create another quote because the context ID still refers to the opportunity instead of the quote. Create a custom Lightning web component and add it to the Flexcard, so that the browser URL references the context ID of the quote.