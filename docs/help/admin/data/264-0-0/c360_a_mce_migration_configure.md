---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66ff497119a5989046ac428c3b0a88fb66733a22cd35caa122ae465e56cf2d01
title: "Use Case: Enhance Paid Media Campaigns with First-Party Data"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_mce_migration_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_mce_migration_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c136bd0c9a3f3b204423bebc6ede502b1fea474fe81e192b7dd036fa5e0f1806
description: A marketing team wants to activate their existing MCE Data Extensions to paid media channels for more targeted advertising campaigns. They need to ingest their MCE data into Data Cloud, create audience segments in Data Cloud, and activate the segments to platforms such as Google Ads and Meta.
products:
  - Data 360
release: "264"
---
# Use Case: Enhance Paid Media Campaigns with First-Party Data

A marketing team wants to activate their existing MCE Data Extensions to paid media channels for more targeted advertising campaigns. They need to ingest their MCE data into Data Cloud, create audience segments in Data Cloud, and activate the segments to platforms such as Google Ads and Meta.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data Cloud. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data Cloud edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: Advertising Audiences</td></tr></tbody></table>

## (Optional) Step 1: Generate the Ad Activation Report

The Ad Activation report provides a comprehensive overview of your active Marketing Cloud Advertising audiences. Use this report to simplify your migration from Marketing Cloud Ads to Data Cloud Ads. The report is generated as a Data Extension, so you can ingest it into Data Cloud.

1. In Ad Studio, select **Ad Activation Report** in the Administration tab.
    
    If a report was generated in the past, the new report indicates the date when the previous report was generated. You can access the new report under the Data Extensions tab in Email Studio or Contact Builder. The format of the report name is AdvertisingAudiences-ReportKit-{EID}-{MID}.
2. For enterprise accounts, if you want to include data from all business units in a single report, select the **Include all Business Units** option.
3. Click **Generate Report**. The report can take 30 minutes to be generated. When the report is complete, its status changes from “In Progress” to “Done”.
4. After the report is generated, you can download the report or ingest it in Data Cloud.
    - Click **Export** to export the report.
    - [Create a data stream by using the Marketing Cloud connector](https://help.salesforce.com/s/articleView?id=data.c360_a_create_marketing_cloud_data_extension.htm&type=5&language=en_US) to ingest the report in Data Cloud.

After creating the data stream, map it to a custom Data Model Object (DMO). You can then view your Advertising Audiences data as a Data Cloud report or create an AI agent to analyze the data and optimize the transfer.

## Step 2: Ingest and Map Marketing Cloud Data to Data Cloud

Start by connecting MCE to Data Cloud and then create a data stream to ingest data into Data Cloud.

1. [Set Up a Marketing Cloud Engagement Connection in Data Cloud.](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_marketing_cloud_connection.htm&type=5&language=en_US)
2. [Create a Data Stream from a Marketing Cloud Engagement Data Extension.](https://help.salesforce.com/s/articleView?id=data.c360_a_create_marketing_cloud_data_extension.htm&type=5&language=en_US)
3. [Map your Data Lake Objects (DLOs) to Data Model Objects (DMOs)](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&type=5&language=en_US) to enable segmentation and activation.
    
    You can use only mapped fields and objects with established relationships for segmentation and activation.

## Step 3: Create Activation Targets and Activate Segments

An activation target stores authentication and authorization information for the platform on which you want to activate your audience segments.

Here are the platforms supported for activation.

- Google Ads
- Meta (Facebook)
- LinkedIn
- Amazon Ads
- SnapChat

1. [Create an External Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5&language=en_US) for your paid media platforms.
    
    See [Platform-Specific Requirements for External Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_requirements_for_external_activation_targets.htm&type=5&language=en_US) for setup details on each supported platform.
2. [Create Standard Segments](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&type=5&language=en_US) to break down your data. Consider your campaign goals and how you want to group your audiences before creating segments.
3. [Create an Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5&language=en_US) for an External Platform to activate segments to paid media platforms.

## Step 4: Access Your Audiences on Paid Media Platforms

Add the target user segment to your advertising campaigns.

1. Log in to the account for your paid media platform (for example, Google Ads or Meta).
2. Navigate to your audience or customer lists section.
3. Locate your audience by using the name you assigned during activation.
4. Add ‌your audience to your advertising campaigns.

For segments activated to Google Ads or Amazon Ads, access audience insights directly within Data Cloud:

- [Google Ads Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_google_insights.htm&type=5&language=en_US) 
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Google Ads insights are typically available 5 to 7 days after activation.
- [Amazon Ads Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_google_insights.htm&type=5&language=en_US)
- LinkedIn Insights