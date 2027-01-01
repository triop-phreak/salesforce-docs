---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a17c695ad84844a873554588cc8c17396662354da42871c53ca4722e3dba85d
title: Create a Data Share
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_data_shares.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_shares.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5eec701c8df30edb06f00eab26b485c94fbe4ea9991e08340690c670746761dc
description: Select the Data 360 objects that you want to include in a data share to share with an external system.
products:
  - Data 360
release: "264"
---
# Create a Data Share

Select the Data 360 objects that you want to include in a data share to share with an external system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d82386e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82386e67 ">To create data shares:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82386e67 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To comply with data policies and regulations, data sharing includes the `IndividualGDPRState__dll` object, which provides individuals with consent information. You can use Individual ID to link and honor the consent data for an individual at the data share target.

1. In Data 360, on the Data Shares tab, click **New**.
2. Enter these details and click **Next** .
    
    - Label - The display name of the data share. For Google BigQuery, the character limit is 20, but you can add details in Description. For Snowflake, there’s no character limit.
    - Name - The API name for the data share in Data 360. It's auto-populated to match the label name. You can choose to use a different name.
    - Data Space - A data space is a logical partition to organize your data for profile unification, insights, and marketing in Data 360. Choose “Default” for data space if you don’t have any other data space provisioned in your org.
    - Provide consent for admins or privileged users in the receiving organization other than Salesforce Data Cloud to view and query all records of the data lake objects (DLOs) mapped to data model objects (DMOs) in the data share.
    - Description - Any relevant details of the data share.
3. Select the Data 360 objects that you want to include in the data share.
    
    You can’t share an external data lake object (DLO) or a data model object (DMO) mapped to an external DLO with an external data lake.
4. Click **Save**.