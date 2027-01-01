---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dff53e919a8caef3cb29ebe8f390c79efdc4cc55161f443d1394cad175d07a5
title: Create an Amazon Seller Central Data Stream in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_amznseller_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_amznseller_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 517f9a854042427da14f49d8c6386ef4f8496575be15f4a795b5245fb1602f9b
description: Connect your advertising and ecommerce data to bring in sales data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create an Amazon Seller Central Data Stream in Marketing Cloud Intelligence

Connect your advertising and ecommerce data to bring in sales data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39467e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39467e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39467e38 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39467e38 ">To authenticate with Marketing Cloud Intelligence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39467e38 ">Admin in Amazon Seller Central</td>

          </tr>
        </tbody>
      </table>

1. On the **Connect & Mix** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select the **Amazon Seller Central** connector.
4. In the General section, add an authentication.
5. In the Authentication Properties window, from the **Market Place** dropdown, select the location where you sell your products.
    
    You can have one marketplace per data stream. If you’re using more than one marketplace in your account, create another data stream for this marketplace. You can create as many data streams as needed.
6. Click **Next**.
7. Enter your Amazon Seller Central credentials. Amazon sometimes requests your approval to share some of your data with Marketing Cloud Intelligence.
8. To bring in revenue on product level data, under **Extended Properties**, select **Get Product Level Data**. This means that data is brought in at the product level every day, removing the granularity of order level data. If this checkbox isn’t selected, order level data is pulled instead.
9. To change the mapping, at the bottom of the Create New Stream page, select **Map to Mode**.
10. To apply advanced settings, at the bottom of the Create New Stream page, select **Advanced Settings**.
11. Click **Create**.

Quality check your data:

- Create a report in Amazon Seller Central for the date range and then process the relevant data stream in Marketing Cloud Intelligence for the same date range. Go to **Reports** and then select **Fulfillment by Amazon (FBA)**. Expand **FBA Inventory**, then **FBA Business Reports**, **Sales Reports**, and then select **All Order Report**. For more information, see [Amazon’s Help Site](https://sellercentral.amazon.com/help/hub/reference/200547170).
- Process the relevant data stream in Marketing Cloud Intelligence for the same date range.
- Create a report, table widget, or pivot table in Marketing Cloud Intelligence containing the same dimensions and measurements for the same report and date range.
- Compare the measurement totals and make sure that they align.