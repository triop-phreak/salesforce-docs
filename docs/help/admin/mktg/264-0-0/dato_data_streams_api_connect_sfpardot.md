---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a20db3ff2bb4ed8c9673bf9175e6fb89889a43d71183f4a170b346e65d84cc41
title: Salesforce Account Engagement API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_sfpardot.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_sfpardot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b21060e9d23b70feb5e2a5ec4703c65873518387b37e7109ebc0d51e26d2088
description: Marketing Cloud Account Engagement (Pardot) is Salesforce’s B2B marketing automation solution. If you’re a business that sells to other businesses (or B2B), Account Engagement can automate your marketing activities and unite your marketing and sales departments so that they can work better together.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Salesforce Account Engagement API Connector

Marketing Cloud Account Engagement (Pardot) is Salesforce’s B2B marketing automation solution. If you’re a business that sells to other businesses (or B2B), Account Engagement can automate your marketing activities and unite your marketing and sales departments so that they can work better together.

- Channel: Email Marketing, Lead Generation, Sales, Forms
- Data Stream Type: Messaging (for Account Engagement Email Marketing data); CRM Leads (for Account Engagement Prospects data); CRM (for Account Engagement Opportunities data); Conversions (for Account Engagement Forms data)
- Data Lagging: 1 Day

## Prerequisites

- New Account Engagement data streams - To connect to a new data stream you must use the credentials of an SSO-enabled Salesforce user who has Account Engagement access.
    - In cases where the organization section displays “Manual Business Unit ID Input”, insert your Business Unit ID in the extended properties section. To find your Business Unit ID:
        1. Log into Salesforce using the same account you use to log into Account Engagement.
        2. Go to **Setup > Account Engagement > Business Unit Setup**.
        3. The business unit ID (BUID) begins with "0Uv" and is 18 characters long.
- Existing Account Engagement data streams - will continue to work using the legacy authentication method (API Key & Account Engagement User name). However, we strongly recommend that you reauthenticate using the new approach, leveraging the BUID (if needed) as described earlier.

## Details

Data is retrieved according to a Daily breakdown and not LIFETIME. In order to retrieve LIFETIME data, process the Data Stream from the Campaign start date.

In Marketing Cloud Intelligence, data is tracked by the day, therefore a measurement such as 'Opens' increases over time as more people open the email. For example, if you filter on the send date of Jun 14, you’ll see a discrepancy between Marketing Cloud Intelligence and Account Engagement.

## General Setup

In this section, after entering your credentials, select the relevant Organization you want to retrieve data for.

## Advanced Settings

This section allows you to define advanced settings for your API connector. The settings are the same for all API connectors.

## Extended Properties

- **Get Email Name** - Select this checkbox to retrieve the email name when pulling data from Pardot.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note Retrieving the Email Name dramatically increases the number of API calls that could result in you reaching your profile’s rate limit (see ‘Known Issues’).
- **Get Prospect Data** - Select this checkbox to retrieve prospect data as well as email marketing data.
- **Get Opportunity Data** - Select this checkbox to retrieve opportunity data as well as email marketing data.
- **Business unit ID** - In cases where the organization section displays “Manual Business Unit ID Input”, insert your Business Unit ID as described earlier.
- **Get Forms Data** - Select this checkbox to retrieve forms data as well as email marketing data.

## Known Issues

Account Engagement has a rate limit for API calls on the profile level that could lead to processing failures when processing failed statistics or large sets of days. Before engaging in bulk processing, check your concurrent API calls rate limit under the **Pardot User Profile** to avoid failures. For more information about Account Engagement API, see the [Account Engagement API documentation](https://developer.salesforce.com/docs/marketing/pardot/overview).

## How to QA Your Data

This section describes how to make sure your Data is working in Marketing Cloud Intelligence.

- Create the desired report within **Marketing Assets** in the Salesforce Account Engagement platform for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table or Widget/Pivot Table within Marketing Cloud Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.

## Deleting Account Engagement Data

Deleting your Account Engagement connector only deletes email marketing data and not CRM leads or CRM data. This is because the Prospects and Opportunities data is retrieved from Account Engagement via the CRM data stream types that upload data at the workspace level and not at the data stream level. You can only delete the CRM-related data from the Dimension Explorer. Complete the following steps to delete the CRM related data:

1. Navigate to **Connect & Mix**.
2. Expand the **Dimensions** tab and select **Dimension Explorer**.
3. In the search box, select the entity you want to delete, for example, **Lead**. Notice that there are two ‘**Lead**’ entities and two ‘**Opportunity**’ entities that appear. When deleting an entity, always pick the bottom entity of the two.
4. All the data that has been retrieved into the workspace for the selected entity, is displayed. For example, if ‘Lead’ has been selected then all the leads that have been retrieved into the workspace are displayed.
5. Click **Delete** to delete all the keys within the selected entity, or select the specific key you want to delete and then click **Delete**.

## Suggested Best Practices

- It’s recommended to rename the display names for the following dimensions so that you can easily recognize what each dimension is:
    - Message Send Name to Account Engagement Campaign (Email)
    - Lead Custom Attribute 01 to Account Engagement Campaign (Leads)
    - Opportunity Custom Attribute 01 to Account Engagement Campaign (Opportunities). Custom Attribute 01 is preserved for longer values. If your values are short, then it’s recommended you map to another custom attribute to avoid any issues.
- In order to create interconnectivity at the Account Engagement Campaign level, between the different data stream types, it’s recommended to create the following two fusions:
    
    - Pardot Campaign (Email) <---> Pardot Campaign (Leads)
    - Pardot Campaign (Leads) <---> Pardot Campaign (Opportunities)
    
    These fusions will transitively also fuse between Pardot Campaign (Email) and Pardot Campaign (Opportunities) meaning that for any Pardot Campaign, you are able to see measurements and attributes from all three data stream types.
    
    However, the example assumes that you changed the display names as suggested above, if not, use the original dimension names.
- In Account Engagement, prospects don’t have a ‘Status’ dimension, however, the prospect’s status can be determined from the Prospect’s Stage dimension. It’s recommended to not leave the Marketing Cloud Intelligence Lead Status dimension unmapped. Instead, you can use a mapping formula to create the lead status value based on the prospect stage. The following image shows an example of how this can be set up:
    
    ![Pardot mapping formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_api_pardot.png)
    
    When you set up the above logic yourself, it’s important to apply the appropriate logic according to what prospect stage values are considered to be prospects that have been converted to opportunities within your data, for example with a ‘`QUALIFIED`’ status, and which are still just leads, for example an ‘`UNQUALIFIED`’ status.