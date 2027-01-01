---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d345af007c26ffa67fdc3b542ed023724d13c29d92c8c53849e2b1f933b5252
title: Create a Data Extension in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_data_extension_in_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_extension_in_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1dbd3a616224264bf02d404251f2e07bad7996e5001859db32435ec662c919f
description: Quickly create a data extension for Journey Builder API Events of a data action directly in Data 360. This automated process removes the need to go to Marketing Cloud Engagement.
products:
  - Data 360
release: "264"
---
# Create a Data Extension in Data 360

Quickly create a data extension for Journey Builder API Events of a data action directly in Data 360. This automated process removes the need to go to Marketing Cloud Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d75096e75">User Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75096e75 ">To create a data extension in data action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75096e75 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Data Actions tab.
2. Open a data action with draft status and click **Create Data Extension**.
3. Click **Create**. The data extension is created in the folder path Data Extensions-> Salesforce CDP-> Data Actions Data Extensions in Marketing Cloud Engagement.
4. Create a [Journey builder API event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_api_entry_source_use_case_1.htm&type=5&language=en_US) in Marketing Cloud that uses this data extension name.
5. In Data 360, edit the corresponding data action target and select the Journey Builder API Event that you created. After saving, the status of the data action target and the data action becomes active.
    
    - After the data extension is created, if the schema for the DMO or CIO attributes is updated, click **Sync Data Extension** to get the latest changes to the data extension.
    - The data extension created within Data 360 isn’t deleted if the corresponding data action and the data action target are deleted.

#### See Also

- [_Salesforce Help_: Configure a Data Extension to Store a Data Action Payload](https://help.salesforce.com/s/articleView?id=data.c360_a_data_extension_data_action_payload.htm&language=en_US)
- [_Salesforce Help_: Create a Data Action in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_action_in_customer_data_platform.htm&language=en_US)