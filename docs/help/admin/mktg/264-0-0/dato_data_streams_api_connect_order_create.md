---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d72b39f3ac354915f11a902f27a64fc3ab1833944faa578d313b1d5150993077
title: Create an Order Management System Data Stream in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_order_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_order_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03fcb31bcc14b3f7f72391c8513fb6933c805d8df0b189a31f35548520531e73
description: To connect your Order Management System (OMS) data to Marketing Cloud Intelligence to pull orders, fulfillment, shipping, payment processing, and more, you create an API data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create an Order Management System Data Stream in Marketing Cloud Intelligence

To connect your Order Management System (OMS) data to Marketing Cloud Intelligence to pull orders, fulfillment, shipping, payment processing, and more, you create an API data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17776e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17776e38 "> To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17776e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. On the **Connect and Mix** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select the **Order Management System** connector.
4. In the General section, enter your OMS credentials. The account you’re pulling data for is selected.
5. Select the advertiser that you’re pulling data for.
6. To change the mapping, click **Mapping**. You can always access mapping by selecting **Map to Model** at the bottom of the **Create New Stream** page.
7. To define advanced settings for the data stream, at the bottom of the Create New Stream page, select **Advanced Settings**.
8. Click **Create**.

Quality check your data.

1. To create a match between the order key in Marketing Cloud Intelligence to the order in OMS, use the URL in OMS. The order key appears at the end of the URL.
2. Create a report in the OMS platform for the date range and then process the relevant data stream in Marketing Cloud Intelligence for the same date range.
3. Create a report, table widget, or pivot table in Marketing Cloud Intelligence containing the same dimensions and measurements for the same report and date range.
4. Compare the measurement totals and make sure that they align.

#### See Also

- [Mapping Your Source Data in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping.htm&release=264.0.0&type=5 "Mapping connects the source fields in your uploaded file to the corresponding Marketing Cloud Intelligence fields. Intelligence uses machine learning algorithms to map your data. The mapping process is similar regardless of which method you use to upload your data, with some minor differences. If you’re using an API connector to upload your data, Marketing Cloud Intelligence automatically maps the fields for you, but you can make changes to the mapping. If you’re using TotalConnect, Intelligence identifies the most suitable data stream type according to your data and offers an initial mapping suggestion.")
- [Define Additional Settings to a Data Stream](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_settings.htm&release=264.0.0&type=5 "Define additional settings to your data stream, such as ignore empty rows, execute only when part of a workflow and more. The settings are dynamic according to the data stream type you’re creating or editing.")