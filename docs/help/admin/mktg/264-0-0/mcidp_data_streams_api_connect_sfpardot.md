---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1eb36fc414e214eb4d6452fa46b5cc93c3891ecb2d2b043b9055a39b0180d51c
title: Salesforce Pardot API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_sfpardot.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_sfpardot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a62b34f5509dddf15f6a5b8699c141a7b0576e34349e73b85b70d41e8c49fba5
description: Pardot is Salesforce’s B2B marketing automation solution. If you’re a business that sells to other businesses (or B2B), Pardot can automate your marketing activities and unite your marketing and sales departments so that they can work better together.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Salesforce Pardot API Connector

Pardot is Salesforce’s B2B marketing automation solution. If you’re a business that sells to other businesses (or B2B), Pardot can automate your marketing activities and unite your marketing and sales departments so that they can work better together.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note Salesforce Pardot is now Marketing Cloud Account Engagement.

- **Channel**: Email Marketing, Lead Generation, Sales, Forms
- **Data Stream Type**: Messaging (for Pardot’s Email Marketing data); CRM Leads (for Pardot’s Prospects data); CRM (for Pardot’s Opportunities data); Conversions (for Pardot’s Forms data)
- **Data Lagging**: 1 Day

## Prerequisites

- **New Pardot data streams** - To connect to a new data stream you must use the credentials of an SSO-enabled Salesforce user who has Pardot access.
    - In cases where the organization section displays “Manual Business Unit ID Input”, insert your Business Unit ID in the extended properties section. To find your Business Unit ID:
        1. Log into Salesforce using the same account you use to log into Pardot.
        2. Go to **Setup > Pardot > Pardot Account Setup**.
        3. The Pardot Business Unit ID (BUID) begins with "0Uv" and is 18 characters long.
- **Existing Pardot data streams** - will continue to work using the legacy authentication method (API Key & Pardot User name). However, we strongly recommend that you reauthenticate using the new approach, leveraging the BUID (if needed) as described earlier.

## Details

Data is retrieved according to a Daily breakdown and not LIFETIME. In order to retrieve LIFETIME data, process the Data Stream from the Campaign start date.

In Marketing Cloud Intelligence Data Pipelines, data is tracked by the day, therefore a measurement such as 'Opens' increases over time as more people open the email. For example, if you filter on the send date of Jun 14, you’ll see a discrepancy between Marketing Cloud Intelligence Data Pipelines and Pardot.

## General Setup

In this section, after entering your credentials, select the relevant Organization you want to retrieve data for.

## Advanced Settings

This section allows you to define advanced settings for your API connector. The settings are the same for all API connectors.

## Extended Properties

- **Get Email Name** - Select this checkbox to retrieve the email name when pulling data from Pardot.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
    
    Note Retrieving the Email Name dramatically increases the number of API calls that could result in you reaching your profile’s rate limit (see ‘Known Issues’).
- **Get Prospect Data** - Select this checkbox to retrieve prospect data as well as email marketing data.
- **Get Opportunity Data** - Select this checkbox to retrieve opportunity data as well as email marketing data.
- **Business unit ID** - In cases where the organization section displays “Manual Business Unit ID Input”, insert your Business Unit ID as described earlier.
- **Get Forms Data** - Select this checkbox to retrieve forms data as well as email marketing data.

## Known Issues

Pardot has a rate limit for API calls on the profile level that could lead to processing failures when processing failed statistics or large sets of days. Before engaging in bulk processing, check your concurrent API calls rate limit under the **Pardot User Profile** to avoid failures. For more information about Pardot API, see the [Pardot API documentation](https://developer.salesforce.com/docs/marketing/pardot/overview).

## How to QA Your Data

This section describes how to make sure your Data is working in Marketing Cloud Intelligence Data Pipelines.

- Create the desired report within **Marketing Assets** in the Salesforce Pardot platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
- Create a Report/Table or Pivot Table within Marketing Cloud Intelligence Data Pipelines containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.

## Deleting Pardot Data

Deleting your Pardot connector only deletes email marketing data and not CRM leads or CRM data. This is because the Prospects and Opportunities data is retrieved from Pardot via the CRM data stream types that upload data at the workspace level and not at the data stream level. You can only delete the CRM-related data from the Dimension Explorer. Complete the following steps to delete the CRM related data:

1. Navigate to **Import**.
2. Expand the **Dimensions** tab and select **Dimension Explorer**.
3. In the search box, select the entity you want to delete, for example, **Lead**. Notice that there are two ‘**Lead**’ entities and two ‘**Opportunity**’ entities that appear. When deleting an entity, always pick the bottom entity of the two.
4. All the data that has been retrieved into the workspace for the selected entity, is displayed. For example, if ‘Lead’ has been selected then all the leads that have been retrieved into the workspace are displayed.
5. Click **Delete** to delete all the keys within the selected entity, or select the specific key you want to delete and then click **Delete**.

## Suggested Best Practices

- It’s recommended to rename the display names for the following dimensions so that you can easily recognize what each dimension is:
    - Message Send Name to Pardot Campaign (Email)
    - Lead Custom Attribute 01 to Pardot Campaign (Leads)
    - Opportunity Custom Attribute 01 to Pardot Campaign (Opportunities). Custom Attribute 01 is preserved for longer values. If your values are short, then it’s recommended you map to another custom attribute to avoid any issues.
- In order to create interconnectivity at the Pardot Campaign level, between the different data stream types that retrieve your Pardot data, it’s recommended to create the following two fusions:
    
    - Pardot Campaign (Email) <---> Pardot Campaign (Leads)
    - Pardot Campaign (Leads) <---> Pardot Campaign (Opportunities)
    
    These fusions will transitively also fuse between Pardot Campaign (Email) and Pardot Campaign (Opportunities) meaning that for any Pardot Campaign, you are able to see measurements and attributes from all three data stream types.
    
    However, the example assumes that you changed the display names as suggested above, if not, use the original dimension names.
- In Pardot, prospects don’t have a ‘Status’ dimension, however, the prospect’s status can be determined from the Prospect’s Stage dimension. It’s recommended to not leave the Marketing Cloud Intelligence Data Pipelines Lead Status dimension unmapped. Instead, you can use a mapping formula to create the lead status value based on the prospect stage. The following image shows an example of how this can be set up:
    
    ![Pardot mapping formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_data_api_pardot.png)
    
    When you set up the above logic yourself, it’s important to apply the appropriate logic according to what prospect stage values are considered to be prospects that have been converted to opportunities within your data, for example with a ‘`QUALIFIED`’ status, and which are still just leads, for example an ‘`UNQUALIFIED`’ status.