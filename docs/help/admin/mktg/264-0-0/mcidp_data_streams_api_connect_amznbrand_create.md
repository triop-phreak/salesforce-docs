---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acc0d2d8192226d2817a0771f06b08edc27de2b87784ea16f09a457aea4a4423
title: Create an Amazon Vendor Brand Analytics Data Stream in Marketing Cloud Intelligence Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_amznbrand_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_amznbrand_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 376e2d4a3d25faf586f0a4698a3994ea8a66891030c47cb3978bb7fa4def781e
description: Connect your Amazon Vendor Brand Analytics data to Marketing Cloud Intelligence Data Pipelines to pull in customer purchase data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create an Amazon Vendor Brand Analytics Data Stream in Marketing Cloud Intelligence Data Pipelines

Connect your Amazon Vendor Brand Analytics data to Marketing Cloud Intelligence Data Pipelines to pull in customer purchase data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48448e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48448e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48448e38 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48448e38 ">To authenticate with Marketing Cloud Intelligence Data Pipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48448e38 ">Admin in Amazon Seller Central</td>

          </tr>
        </tbody>
      </table>

1. On the **Import** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select the **Amazon Vendor Brand Analytics** connector.
4. In the **General** section, add an authentication. Before creating a connection, make sure that you’re logged in to Amazon Vendor Central to avoid a longer authentication process.
5. In the **Authentication Properties** window, from the Marketplace location dropdown, select the location of your store or marketplace. You can have one marketplace per data stream. If you’re using more than one marketplace in your account, create a data stream for each marketplace. You can create as many data streams as needed.
6. Click **Next**.
7. Enter your Amazon Vendor Central credentials. Amazon sometimes requests your approval to share some of your data with Marketing Cloud Intelligence Data Pipelines.
8. To change the mapping, at the bottom of the **Create New Stream** page, select **Map to Model**.
9. To apply advanced settings, at the bottom of the **Create New Stream** page, select **Advanced Settings**.
10. Click **Create**.
11. Quality check your data.
    1. Create a report in the Amazon Vendor Central platform for the date range. On the **Reports** tab, select **Brand Analytics Reports** and then select **Sales Diagnostics**.
    2. Process the relevant data stream in Marketing Cloud Intelligence Data Pipelines for the same date range.
    3. Create a report, or pivot table in Marketing Cloud Intelligence Data Pipelines containing the same dimensions and measurements for the same report and date range.
    4. Compare the measurement totals to make sure that they align.