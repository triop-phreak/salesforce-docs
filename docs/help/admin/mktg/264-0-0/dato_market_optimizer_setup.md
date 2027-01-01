---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf685ef19fdf9655c4abef004f4a0d916f4137d2a7b2c6a998a101a2b83e5301
title: Set Up the eCommerce Optimizer App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_optimizer_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_optimizer_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8f95eedcf0894bfb9831ac9c7a7d9bd3edb5558f3975b56b6cf4a45498dc417
description: The eCommerce Optimize app provides an analysis of Return On Ad Spend (ROAS) data. Setting up the app involves connecting your revenue data and spend data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up the eCommerce Optimizer App

The eCommerce Optimize app provides an analysis of Return On Ad Spend (ROAS) data. Setting up the app involves connecting your revenue data and spend data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67120e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67120e38 ">To install Marketplace apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67120e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

Installing the eCommerce Optimizer app requires:

- A Google Analytics account with ecommerce Transactions tracking implemented.
- If using custom Google Analytics data streams, mapped revenue to the Web Site Transaction Revenue field.
- Credentials or existing data streams of spend, such as Facebook ads, Google Adwords, Linkedin, and Ads.

1. Install the eCommerce Optimizer app:
    1. In Marketing Cloud Intelligence, on the Marketplace tab, select **Apps**.
    2. Select the app, and then click **Get it Now**.
2. Connect your revenue data:
    1. Click **Start with your revenue data**.
    2. Connect to a Google Analytics data stream or create one. All websites configured for the account appear in a list.
    3. Select the website that you’re pulling data for.
3. Enable additional touch points to show a page-level breakdown of the Google Analytics connector, which allows the app to show insights of conversions in your site.
    1. Select **Enable page data points**. A preview of the funnel appears.
    2. Click **Next**.
4. Connect your spend data:
    1. Connect to an existing data stream or create one. If you’re creating a data stream, you can enter authentication details for Google Ads or Facebook Ads.
    2. If you’re connecting to existing data streams, all of the spend data streams found in your workspace appear in a list. These data streams are available: Facebook Ads, Google AdWords, LinkedIn Ads, Twitter Ads, YouTube Ads, and Pinterest Ads.
    3. To remove a data steam, click the trash icon.
    4. To add a new data stream from your workspace, click **Add Data Stream from workspace**.
    5. Select the measurement that represents spend in each data stream. Media Cost is selected by default. If the data stream uses a different measurement, such as booked cost, change the default measurement.
    6. To change the date range of the measurement data, use the date picker. At the bottom of the table, you can see the total ad spend data. This total changes according to the measurements and dates that you select.
    7. Click **Next**.
5. Review the number of data streams and names for revenue and spend.
6. To complete the installation, click **Finish**.

Installing the eCommerce Optimizer app creates these entities:

- Data Streams
- Calendar Events – Created by default for these major commerce events:
    - Blue Monday
    - Valentine’s Day
    - International Women’s Day
    - Easter Sunday and Easter Monday
    - May Day
    - Mother’s Day
    - Father’s Day
    - Halloween
    - Singles’ Day
    - Thanksgiving
    - Black Friday
    - Cyber Monday
    - Saint Nicholas Day
    - Christmas Day
- Classification Rules – Created to map the different channels and platforms.
- Calculated Dimensions – Created based on the classification rules.
- Calculated Measurements – Created based on your data.
- Filtered Measurements – If you select the page event checkbox during configuration, a funnel chart and a new Cart Pages Viewed underlying entity are created.
    
    ![optimizer filtered measurements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_optimizer_filtered_measures.png)
- EMI Bots – Created based on your data.