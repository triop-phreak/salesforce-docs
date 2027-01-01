---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22913d213613bc8ee1ece1224904512c3e4fb2ec15c708b0d0f1084bf9ee12bc
title: Create Streams for Return Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_create_streams_return_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_create_streams_return_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8f008fc956773a20a4e7933828e5721a469e6b6b63583a563300c88c6498d32
description: You can complete most of the Return Insights configuration by using the Data 360 Setup guide. After you finish setting up Data 360, create data streams. Data streams are the connections and associated data ingested into Data 360.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Create Streams for Return Insights

You can complete most of the Return Insights configuration by using the Data 360 Setup guide. After you finish setting up Data 360, create data streams. Data streams are the connections and associated data ingested into Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To use Return Insights, [turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US), [set up an admin user](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&type=5&language=en_US), and [connect the source Salesforce org to Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Data Cloud**.
2. On the Data Streams tab, click **New**.
3. For Connected Source, select **Salesforce CRM**, and click **Next**.
4. Select the org that you’re creating data streams for.
5. Click **All Objects**.
6. Search for and select **Order Product Summary**, and click **Next**.
7. For Object Details, select **Engagement**, and for Event Time Field, select **Created Date**.
8. Click **Next**.
9. Review the order product summary fields, and click **Next**.
10. Click **Deploy**.
11. Return to the list of streams. Open the action menu at the end of the row for your new stream, and click **Refresh Now**.

#### See Also

- [Return Insights Overview](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights.htm&release=264.0.0&type=5 "Use Einstein to identify products with high return rates and analyze the reasons that customers are retuning them.")
- [Return Insights Setup](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights_setup.htm&release=264.0.0&type=5 "You can complete most of the initial Einstein configuration using the Data 360 Setup Guide.")