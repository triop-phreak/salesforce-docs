---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fae99e2c4dd1bbd84ae994db54e006d0ee2eb56f43e3811d203259207cc4a3f6
title: Add Subscribers to a Quote or Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_b2b_add_subscribers_to_a_quote_or_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_add_subscribers_to_a_quote_or_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3315e3c3be373be09b5c55443a9f2268cee3b922460a6b34e95f4f928d6570fc
description: After you create a quote or order, add subscribers to the quote or order. Add subscribers by manually entering the subscriber details or by using a CSV file.
products:
  - Media
release: "264"
---
# Add Subscribers to a Quote or Order

After you create a quote or order, add subscribers to the quote or order. Add subscribers by manually entering the subscriber details or by using a CSV file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud Advanced</td></tr></tbody></table>

## Add a Subscriber Manually

Add a subscriber one at a time by manually entering the subscriber details. Incrementally add subscribers to quotes or orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10405e107">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10405e107 ">To add a subscriber manually:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10405e107 ">
                  <p style="margin-bottom:0;">CME Sales Features</p>
                </td>

              </tr>
            </tbody>
          </table>

To add multiple subscribers at once, see [Add Subscribers in Bulk by Using a CSV File](https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_add_subscribers_to_a_quote_or_order.htm&release=264.0.0&type=5 "To add subscribers in bulk, upload a CSV file with subscriber data from the Subscribers tab of a quote or order. Salesforce automatically maps the file columns to the corresponding fields. Alternatively, map columns manually from the uploaded file to fields in the quote line item recipient or order product recipient objects.").

1. On the quote or order record page, click the **Subscribers** tab.
2. Click ![The Add icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_slm_upload_csv_file_in_comms_sales.jpg)
3. Select **Add New Subscriber** for select how to add subscribers.
4. Enter the new subscriber details, and then click **Add to List**.
    
    To add more subscribers, repeat steps 3 and 4.
5. Click **Submit**.
    
    The subscriber is added to the Subscribers tab.

## Add Subscribers in Bulk by Using a CSV File

To add subscribers in bulk, upload a CSV file with subscriber data from the Subscribers tab of a quote or order. Salesforce automatically maps the file columns to the corresponding fields. Alternatively, map columns manually from the uploaded file to fields in the quote line item recipient or order product recipient objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10405e232">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10405e232 ">To add subscribers from a CSV file:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10405e232 ">
                  <p>CME Sales Features</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Advanced CSV Data Import</p>
                </td>

              </tr>
            </tbody>
          </table>

To upload multiple subscribers to a quote or order, create a CSV file with the subscriber details. Download a [sample subscribers file](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/sample_subscribers.csv.zip) and update the file with your subscriber details. Alternatively, create a CSV file containing the subscriber details with SubscriberRole, SubscriberFirstName, SubscriberLastName, Name, MobStnIntlSbscrbDirNbr, ServiceCity, ServiceState, SubscriberEmail, and ServicePostalCode column headings.

When you upload the file, the fields are mapped based on the column heading. Alternatively, map columns manually from the uploaded file.

1. Create a CSV file with the required subscribers details.
2. On the quote or order record page, click the **Subscribers** tab.
3. Click ![Upload icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_slm_upload_csv_file_in_comms_sales.jpg)
4. Click **Upload Files** or drop a CSV file. After the files are uploaded, click **Done**.
5. To manually map fields.
    1. Click **Map Columns**.
    2. Modify the mapping as needed.
    3. Save your mappings.
    4. Click **Add**.
6. To automatically map the fields and add, click **Add**.
    
    The subscribers from the CSV file are added to the Subscribers tab.