---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9094e1498ff0c6b08fb3730131457e9c4c452359441f15aa82bcc6ac28b17f5
title: Set Up the Ecommerce Marketing Insights App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_ecomm_app_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_ecomm_app_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daf4090d0e5eb6a42e6a5ae0b3788919c94b654eaaebb0e69a40ab792cc91faf
description: Connect your ecommerce, marketing, and web analytics platforms with the Ecommerce Marketing Insights app. You can connect to data streams in your workspace or add new ones. You can use the existing API connectors or ingest your data as a TotalConnect data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up the Ecommerce Marketing Insights App

Connect your ecommerce, marketing, and web analytics platforms with the Ecommerce Marketing Insights app. You can connect to data streams in your workspace or add new ones. You can use the existing API connectors or ingest your data as a TotalConnect data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13660e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13660e38 ">To install Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13660e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

Ecommerce Marketing Insights supports:

- Amazon Vendor, Amazon Seller Central, Amazon Vendor Brand Analytics, Salesforce B2C, and Salesforce Order Management ecommerce platforms
- All marketing ads platforms
- Google Analytics for web analytics

Before you begin

You must have credentials to at least one ecommerce platform, and one marketing platform.

1. Install the Ecommerce Marketing Insights app.
    1. In Marketing Cloud Intelligence, on the Marketplace tab, select **Apps**.
    2. Select the app, and click **Get it Now**.
    3. Click **Start**.
2. Choose which ecommerce platforms you want the app to connect to.
    
    ![ecommerce\_app\_open](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_ecomm_step1.png)
    
    1. Deselect the data streams that you don’t want to connect to.
    2. If you want to create a data stream, click **Add New**.
        
        All available platforms appear. The new data stream is also added to your workspace and affects your workspace total row usage.
    3. Select a platform.
    4. Enter your login details. For example, if you select Amazon Seller Central, select the Amazon user and profile.
        
        ![ecomm\_add\_new](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_ecomm_authenticate.png)
    5. Click **Create**.
3. Connect your marketing platforms.
    1. Deselect the data streams that you don’t want the app to connect to.
    2. If you want to create a data stream, click **Add New**.
    3. Click **Next**.
4. (Optional) Connect your web analytics platforms. If you choose not to connect to web analytics data, you can’t see all the insights when opening the app.
    1. Deselect the data streams that you don’t want the app to connect to.
    2. If you want to create a data stream, click **Add New**.
5. Click **Install**.