---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1c387d19e5e69e2119e3a24629edcad87a5dc9041a3cdd77a0eeaa51af7b5a6
title: Create an Amazon Vendor Central Inventory Data Stream in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_amznvendor_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_amznvendor_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7314b8b863a44ff84062f8e05659cde7743d37849ccb0beede7ae44ca07dfa3f
description: Connect your Amazon Vendor Central Inventory data to Marketing Cloud Intelligence.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create an Amazon Vendor Central Inventory Data Stream in Marketing Cloud Intelligence

Connect your Amazon Vendor Central Inventory data to Marketing Cloud Intelligence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101490e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101490e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101490e38 ">Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101490e38 ">To authenticate with Marketing Cloud Intelligence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101490e38 ">Admin in Amazon Vendor Central Inventory</td>

          </tr>
        </tbody>
      </table>

1. On the **Connect & Mix** tab expand **Data Streams**.
2. Click **Add New**.
3. Select the **Amazon Vendor Central Inventory** connector.
4. In the General section, add an authentication. Make sure you’re logged into Amazon Vendor Central Inventory before creating a new connection to avoid a longer authentication process.
5. In the Authentication Properties window, from the **Market place Location** dropdown, select the location of your store or marketplace.
    
    You can have one marketplace per data stream. If you’re using more than one marketplace in your account, create another data stream for this marketplace. You can create as many data streams as needed.
6. Click **Next**.
7. Enter your Amazon Vendor Central credentials. Amazon sometimes requests your approval to share some of your data with Marketing Cloud Intelligence.
8. To change the mapping, at the bottom of the Create New Stream page, select **Map to Mode**.
9. To apply advanced settings, at the bottom of the Create New Stream page, select **Advanced Settings**.
10. Click **Create**.

Quality check your data.

- Create a report in the Amazon Vendor Central platform for the date range and then process the relevant data stream in Marketing Cloud Intelligence for the same date range.
- Create a report, table widget, or pivot table in Marketing Cloud Intelligence containing the same dimensions and measurements for the same report and date range.
- Compare the measurement totals and make sure they align.