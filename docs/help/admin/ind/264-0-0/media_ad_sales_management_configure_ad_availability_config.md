---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c71e9eeff007f41ad3874e56ae5b44b402d216ca399b38652b7e2c5563f93ed
title: Media Proposal and Plan Customizations with Ad Availability View Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_availability_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1b5a82ec9f76a0f804691e5658808b333973adbf3a72c4e920c010110043ded
description: The Media Plan and Proposal Configuration setting adds a list of Ad Availability View Configuration records in Salesforce. Ad Availability View Configuration records drive the configuration of the different pages, components, tabs, modals, and buttons that media planners and sales reps interact with when configuring media plans and media proposals. Admins can edit the records to decide what media planners and sales reps can interact with. Or, admins can create records based on what they want media planners and sales reps to view or engage with based on the company's requirements.
products:
  - Media
release: "264"
---
# Media Proposal and Plan Customizations with Ad Availability View Configuration

The Media Plan and Proposal Configuration setting adds a list of Ad Availability View Configuration records in Salesforce. Ad Availability View Configuration records drive the configuration of the different pages, components, tabs, modals, and buttons that media planners and sales reps interact with when configuring media plans and media proposals. Admins can edit the records to decide what media planners and sales reps can interact with. Or, admins can create records based on what they want media planners and sales reps to view or engage with based on the company's requirements.

- **[How Ad Availability View Configuration Records Work](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_learn.htm&release=264.0.0&type=5)**  
    Each Ad Availability View Configuration record consists of a few critical field values that dictate how each record drives the configuration of pages, tabs, modals, and buttons that media planners and sales reps interact with while working on media proposals and media plans.
- **[Default Ad Availability View Configuration Records](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_records.htm&release=264.0.0&type=5)**  
    Review the list of Ad Availability View Configuration records that are provided with Advertising Sales Management and understand what each record does and how the records can be customized.
- **[Proposal Builder Customizations with Ad Availability View Configuration](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_proposal.htm&release=264.0.0&type=5)**  
    Media planners and sales reps use the Proposal Builder to create media proposals that respond to request for proposals (RFPs). Admins can customize the Proposal Builder components to ensure that media planners and sales reps have access to information and quick actions that are most relevant to them when they work on media proposals
- **[Media Plan Customizations with Ad Availability View Configuration](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_plan.htm&release=264.0.0&type=5)**  
    Media planners and sales reps create media plans to manage the complete quoting process for media campaigns of advertisers. Admins can customize various media plan aspects to customize media plans based on the company's unique quoting process requirements.
- **[Create Ad Availability View Configuration Records for Media Plan Amendments](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_add_amend.htm&release=264.0.0&type=5)**  
    After a media planner or sales rep activates an advertisement campaign order, an ad operations specialist can initiate an amendment from the order record page. Salesforce then creates an amended media plan that includes the information from the standard line item fields in the original media plan. If ad quote lines and their child records are included in the context definition, they're copied from the original media plan to the new media plan. To set the original quote and order to the Amended status, admins create an Ad Availability View Configuration record. To copy custom quote line item fields from the original media plan to the amended one, can create another such record.
- **[Create Ad Availability View Configuration Record for Pricing Model](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_add_pricing.htm&release=264.0.0&type=5)**  
    Advertising Sales Management supports two ad product pricing models by default: CPM and CPC. To ensure that media planners and sales reps can select between the two pricing models for the ad placements in their media plans, admins must add a Ad Availability View Configuration record for the two pricing models.
- **[Update Summary Record for Ad Availability View Configuration](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ad_availability_summary_rec_res.htm&release=264.0.0&type=5)**  
    Update the Summary Metadata record, which was set as Media Grid Row Actions during the media cloud setup, to the correct label name and configuration type. This allows users to customize the summary component.
- **[Considerations for Working with Ad Availability View Configuration Records](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_considerations.htm&release=264.0.0&type=5)**  
    There are a few things that you must keep in mind while working with Ad Availability View Configuration records to ensure that you are able to make the most of the customization choices provided with the records.

#### See Also

- [_Salesforce Help_: Enable Features for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_enable.htm&language=en_US)