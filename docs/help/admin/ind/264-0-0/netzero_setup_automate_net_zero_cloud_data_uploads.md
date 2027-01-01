---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f856cd1701bb9349feb2d9a490d193c6c2b2dc28b2df5bf80ad55c4a367d841b
title: Automate Net Zero Cloud Data Uploads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_automate_net_zero_cloud_data_uploads.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_automate_net_zero_cloud_data_uploads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6647880d71d12175b6ddc63ba6c7b4c3ba1523dbbbe9c165524579fabed31c1
description: Set up a screen flow to load data from a CSV file to Net Zero Cloud objects by using Flow Builder. You can also create a scheduled flow.
products:
  - Net Zero
release: "264"
---
# Automate Net Zero Cloud Data Uploads

Set up a screen flow to load data from a CSV file to Net Zero Cloud objects by using Flow Builder. You can also create a scheduled flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8590e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8590e78 ">To open, edit, create, or run a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8590e78 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Here are the steps to create a sample flow.

1. From Setup, in the Quick Find box, enter Flows.
2. In Process Automation, select **Flows**.
3. Click **New Flow**.
4. Select **Screen Flow** and then click **Create**.
5. Click the plus icon and select **Get Records**.
6. Enter a label and API name for this element.
7. In the Get Records of This Object section, select **Received Document**.
8. In the Filter Received Document Records section, select the Field as **Status**, Operator as **Equals**, and Value as **SUBMITTED**.
9. Click the plus icon and select **Action**.
10. Search for and select **Import Records from CSV Files**.
11. Enter a label and API name.
12. Set the action input values, using the ID and Target Object API Name record fields retrieved in the Get Records element.
13. Save your changes.
14. Click **Activate**.

To trigger a business process in real time, create a flow or process that runs whenever a record is created or updated. See [Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US).

To use a preconfigured flow to import records into Net Zero Cloud , see [Easy Data Loading with Net Zero Cloud](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000Kj7tDUAR&tab=d).

#### See Also

- [Import Records from CSV File Action](https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/actions_obj_import_records_from_csv_file.htm)