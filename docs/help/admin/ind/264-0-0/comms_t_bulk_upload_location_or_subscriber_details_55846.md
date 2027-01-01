---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3607e4df654f15fe224ff06221ebb22895d4ea31a68801b34b52cda4c04f50ed
title: Bulk Upload Location or Subscriber Details (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_bulk_upload_location_or_subscriber_details_55846.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_bulk_upload_location_or_subscriber_details_55846.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca6e8c7c2c88285982faf61154de0b0ca730c7b8c241560db36ff35b2b98e8e2
description: Adding location and subscriber details one at a time whenever you want to create a quote or enterprise order for an account can be tedious and time consuming. With Enterprise Sales Management, you can upload a file containing details of multiple locations or subscribers, which allows you to quickly use this information in your enterprise quote or enterprise order.
products:
  - Communications
release: "264"
---
# Bulk Upload Location or Subscriber Details (Managed Package)

Adding location and subscriber details one at a time whenever you want to create a quote or enterprise order for an account can be tedious and time consuming. With Enterprise Sales Management, you can upload a file containing details of multiple locations or subscribers, which allows you to quickly use this information in your enterprise quote or enterprise order.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

The file that you upload must be in the CSV or XLSX format. CSV file uploads don't support Norwegian characters for Enterprise Sales Management (ESM) location or subscriber details. If your data includes Norwegian characters, use an XLSX file, because these characters render correctly in that format. You can generate CSV or XLSX file from another system. Based on the fields that you want to import, update the field sets in the Quote Member or Order Member object, if required, and then make sure that the column headings in your file match the field labels in the corresponding field sets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note The information shown on the Location and Subscriber pages is determined by the field sets used by the Quote Member or Order Member object. See [Customize the Location or Subscriber Fields in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_location_or_subscriber_fields_in_the_ui_55756.htm&release=264.0.0&type=5 "In your Enterprise Sales Management org, the information displayed on the Location and Subscriber pages is determined by the field sets used by the Quote Member or Order Member object. These objects also determine the fields that are mapped when you upload locations or subscribers in a file.").

To bulk upload location or subscriber data, follow these instructions:

- **[Create a File with Location or Subscriber Details](https://help.salesforce.com/s/articleView?id=ind.comms_t_bulk_upload_location_or_subscriber_details_55846.htm&release=264.0.0&type=5)**  
    To upload multiple subscribers or locations to an account, create a CSV or XLSX file with the location or subscriber details that you want to add to the account.
- **[Upload a File Containing Locations or Subscribers for an Account](https://help.salesforce.com/s/articleView?id=ind.comms_t_bulk_upload_location_or_subscriber_details_55846.htm&release=264.0.0&type=5)**  
    After creating your CSV and XLSX file, upload it to your Enterprise Sales Management org.

## Create a File with Location or Subscriber Details

To upload multiple subscribers or locations to an account, create a CSV or XLSX file with the location or subscriber details that you want to add to the account.

To create this file, download a [sample locations file](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EnterpriseSalesManagementSampleLocationUpload.csv) in CSV format and a [sample subscribers file](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EnterpriseSalesManagementSubscriberUpload.xlsx) in XLSX format. Enter your data for locations and subscribers in the corresponding file.

Before you upload a file, ensure that the data in the file is as complete and accurate as possible. After you upload a file with the details of multiple locations or subscribers, you can edit the details of an entry in Enterprise Sales Management. However, you can't update and re-upload a file to update existing entries.

After uploading a file with location or subscriber details, if you upload the same file again, the new entries are appended to the existing entries, potentially creating duplicates for many or all entries.

To ensure that the subscriber or location details that you provide can be easily mapped to the appropriate fields in Enterprise Sales Management, check that your spreadsheet or CSV file includes columns with the same headings as the fields in the corresponding field set. If you have not modified the field sets, then your CSV file for locations should contain the following columns:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e146">
                  <p style="margin-bottom:0;">Column Heading</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e152">
                  <p style="margin-bottom:0;">Street Address</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e158">
                  <p style="margin-bottom:0;">Street Supplement 1</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e164">
                  <p style="margin-bottom:0;">City</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e170">
                  <p style="margin-bottom:0;">State</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e177">
                  <p style="margin-bottom:0;">Country</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e183">
                  <p style="margin-bottom:0;">Postal Code</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Column Heading" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e146 ">
                  <p style="margin-bottom:0;">Example</p>
                </td>

                <td data-label="Street Address" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e152 ">
                  <p style="margin-bottom:0;">6649 N Blue Gum St</p>
                </td>

                <td data-label="Street Supplement 1" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e158 ">

                </td>

                <td data-label="City" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e164 ">
                  <p style="margin-bottom:0;">New Orleans</p>
                </td>

                <td data-label="State" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e170 ">
                  <p style="margin-bottom:0;">LA</p>
                </td>

                <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e177 ">
                  <p style="margin-bottom:0;">USA</p>
                </td>

                <td data-label="Postal Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e183 ">
                  <p style="margin-bottom:0;">70116</p>
                </td>

              </tr>
            </tbody>
          </table>

The spreadsheet or CSV file that contains subscriber details should include the following column headings:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e264">
                  <p style="margin-bottom:0;">Column Heading</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e270">
                  <p style="margin-bottom:0;">Last Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e276">
                  <p style="margin-bottom:0;">First Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e282">
                  <p style="margin-bottom:0;">Title</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e288">
                  <p style="margin-bottom:0;">Street Address</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e295">
                  <p style="margin-bottom:0;">City</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e301">
                  <p style="margin-bottom:0;">State</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e307">
                  <p style="margin-bottom:0;">Zipcode</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e313">
                  <p style="margin-bottom:0;">Country</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e319">
                  <p style="margin-bottom:0;">Phone</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e325">
                  <p style="margin-bottom:0;">Email</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68830e332">
                  <p style="margin-bottom:0;">Member Type</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Column Heading" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e264 ">
                  <p style="margin-bottom:0;">Example</p>
                </td>

                <td data-label="Last Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e270 ">
                  <p style="margin-bottom:0;">Clarke</p>
                </td>

                <td data-label="First Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e276 ">
                  <p style="margin-bottom:0;">Michael</p>
                </td>

                <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e282 ">
                  <p style="margin-bottom:0;">VP</p>
                </td>

                <td data-label="Street Address" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e288 ">
                  <p style="margin-bottom:0;">123 Main St</p>
                </td>

                <td data-label="City" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e295 ">
                  <p style="margin-bottom:0;">San Francisco</p>
                </td>

                <td data-label="State" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e301 ">
                  <p style="margin-bottom:0;">CA</p>
                </td>

                <td data-label="Zipcode" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e307 ">
                  <p style="margin-bottom:0;">94102</p>
                </td>

                <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e313 ">
                  <p style="margin-bottom:0;">USA</p>
                </td>

                <td data-label="Phone" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e319 ">
                  <p style="margin-bottom:0;">6105973684</p>
                </td>

                <td data-label="Email" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e325 ">
                  <p style="margin-bottom:0;">email@test.com</p>
                </td>

                <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68830e332 ">
                  <p style="margin-bottom:0;">Location</p>
                </td>

              </tr>
            </tbody>
          </table>

When you upload the file, the fields are mapped based on the column heading. For any columns that are not mapped automatically, you can select the appropriate field from the dropdown lists in the Field Mapping dialog box.

## Upload a File Containing Locations or Subscribers for an Account

After creating your CSV and XLSX file, upload it to your Enterprise Sales Management org.

To upload a file with location or subscriber details:

1. Go to the enterprise quote or enterprise order that you want to work on. You can create or configure an enterprise quote. You can also create and configure an enterprise order.
2. On the enterprise quote page or enterprise order page, click **Location**.
3. In the Upload Location section, click **Choose File**, and select the file that you want to upload.
    
    ![The Field Mapping dialog used to map values from a locations CSV or XLSX file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/b2b_field_mapping.png)
4. Verify or adjust the field mapping of the columns in your file and the Quote Member or Order Member fields.
5. Click **Submit**.
    
    The locations in the file are displayed in the Location page in your enterprise quote or enterprise order.![Example of locations after upload](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/b2b_location_tab_uploaded.png.png)
6. Go to the Subscriber subtab and perform similar steps to upload a file containing details of subscribers.