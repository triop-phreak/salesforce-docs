---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf7cf97e931e1b54854a53ead37ebe030c2623313b772642c44f9f394f6d41fa
title: Add Locations to a Quote and Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_multiple_locations_to_new_and_existing_quotes_and_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_multiple_locations_to_new_and_existing_quotes_and_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f17c157e1d5742560b2543a70861fc56ff7c9ce1315bac6b0540abf9092a460b
description: After you create a quote, the next step is to add locations to the quote or order. Add locations by uploading a CSV file with the location data. Alternatively, add locations by selecting service accounts, or by manually entering new location details.
products:
  - Communications
release: "264"
---
# Add Locations to a Quote and Order

After you create a quote, the next step is to add locations to the quote or order. Add locations by uploading a CSV file with the location data. Alternatively, add locations by selecting service accounts, or by manually entering new location details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions with Communications Cloud Advanced</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note For information on how to create a quote for a new or existing customer with a single site, see [Create Quotes for a New or Existing Customer](https://help.salesforce.com/s/articleView?id=ind.comms_create_quotes_for_a_new_or_existing_customer_with_a_single_site.htm&release=264.0.0&type=5 "When a customer contacts you, search for their account by using their email address. If you don’t find any account, capture the new customer's details and quote information. Review and edit the customer's details as needed. Browse catalogs, add products, and save the quote. Optionally provide billing details for the quote."). For information on how to view quotes or create a quote for an existing customer, see [Create and View Quotes and Orders for an Existing Customer Account](https://help.salesforce.com/s/articleView?id=ind.comms_create_and_view_quotes_and_orders_for_an_existing_customer_account.htm&release=264.0.0&type=5 "Create a quote in Revenue Cloud for Communications and use it to negotiate with your customers, or create an order if you have the final details. View quotes and orders for an account on its record page.").

## Add Locations in Bulk by Using a CSV File

Add locations in bulk by uploading a CSV file with location data from the Locations tab of a quote or order. Salesforce automatically maps the file columns to the corresponding fields. Alternatively, map columns manually from the uploaded file to fields in the quote line item recipient or order product recipient objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20442e120">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20442e120 ">To add locations from a CSV file:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20442e120 ">
                  <p>Revenue Cloud for Communications Features</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Advanced CSV Data
                    Import</p>
                </td>

              </tr>
            </tbody>
          </table>

To upload multiple locations to a quote or order, create a CSV file with the location details. Download a [sample locations file](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/sample_locations.csv.zip) and update the file with your location details, or create a CSV file containing the location details with ServiceStreet, ServiceCity, ServiceState, ServiceCountry, ServicePostalCode, BroadbandConnectionType, MaxDownloadSpeed, MaxDownloadSpeed, MaxUploadSpeed, and Name column headings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note The **RecipientType** column is not supported in the CSV file. Salesforce automatically sets this value when you select the Locations tab.

When you upload the file, the fields are mapped based on the column heading. Alternatively, map columns manually from the uploaded file.

1. Create a CSV file with the required locations details.
2. On the quote or order record page, click the **Locations** tab.
3. Click ![Upload icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/upload_csv_file_in_comms_sales.jpg)
4. Click **Upload Files** or drop a CSV file. After the files are uploaded, click **Done**.
5. To manually map fields.
    1. Click **Map Columns**.
    2. Modify the mapping as needed.
    3. Save your mappings.
    4. Click **Add**.
6. To automatically map the fields and add, click **Add**.
    
    The locations from the CSV file are added to the Locations tab.

## Add a Location Manually

Add a location to a quote or order by selecting service accounts or by manually entering the location details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20442e284">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20442e284 ">To add a location manually:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20442e284 ">
                  <p>Revenue Cloud for Communications Features</p>
                  <p>OR</p>
                  <p style="margin-bottom:0;">CME Sales
                    Features</p>
                </td>

              </tr>
            </tbody>
          </table>

1. On the quote or order record page, click the **Locations** tab.
2. Click ![The Plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/upload_locations_manually_in_comms_sales.jpg)
3. To add locations by selecting a service account, select **Service Account**.
4. Enter the service account name in the autosuggested search field, and then select the service account.
5. To add a new location manually, select **\+ Input New Location**.
6. Enter the new location details, and then click **Add**.
    
    Based on how you added the locations, the Add Locations window shows the location type as Service Account or Input New Location for each of the additions.
7. Click **Submit**.

The location is added to the Locations tab. To add multiple locations at once, see [Add Locations in Bulk by Using a CSV File](https://help.salesforce.com/s/articleView?id=ind.comms_add_multiple_locations_to_new_and_existing_quotes_and_orders.htm&release=264.0.0&type=5 "Add locations in bulk by uploading a CSV file with location data from the Locations tab of a quote or order. Salesforce automatically maps the file columns to the corresponding fields. Alternatively, map columns manually from the uploaded file to fields in the quote line item recipient or order product recipient objects.").