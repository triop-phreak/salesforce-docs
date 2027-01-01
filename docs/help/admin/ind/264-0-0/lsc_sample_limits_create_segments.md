---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7eef7d4c984b018a894a9c8a44a521129bf28fb9983291d5d04319b3345a51b
title: Create Account Segments with Actionable Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limits_create_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_create_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c81003c99852b5152e9d3a5e03b97a944e635b0d395e4fc5d8514351d9d9395c
description: Create account segments by using Salesforce actionable segmentation. Configure a data processing engine to build a dataset from your account, healthcare provider, and territory data. Then create an actionable list definition of type Healthcare Provider List and create actionable lists from the resulting dataset.
products:
  - Life Sciences
release: "264"
---
# Create Account Segments with Actionable Segmentation

Create account segments by using Salesforce actionable segmentation. Configure a data processing engine to build a dataset from your account, healthcare provider, and territory data. Then create an actionable list definition of type Healthcare Provider List and create actionable lists from the resulting dataset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d255643e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255643e68 ">To manage sample limits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255643e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255643e68 ">To create actionable list definitions and actionable lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255643e68 ">
              <p>Health Cloud Starter permission set</p>
              <p>AND</p>
              <p>Actionable Segmentation permission
                set</p>
              <p>AND</p>
              <p>Data Pipelines Base User permission set</p>
              <p>AND</p>
              <p>Query for
                Datapipelines User permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Use Data Processing Engine
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create an actionable list definition, make sure that you set up [person accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_enable_person_account.htm&language=en_US) and [territories](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_territory_setup.htm&language=en_US). Then, grant Read access to these objects and their fields for the Analytics Cloud Integration User and Admin user profiles.

- Account
- Healthcare Provider
- Provider Account Product Information
- Provider Account Territory Information

## Create a Data Processing Engine (DPE) Definition

Clone the provided Create Dataset for Segmentation data processing engine template and configure the writeback object to generate a dataset from your account, healthcare provider, and territory data.

The Create Dataset for Segmentation data processing engine template creates a dataset by integrating data from the account, healthcare provider, provider account product information, and provider account territory information objects.

1. From Setup, in the Quick Find box, find and select **Data Processing Engine** under Workflow Services.
2. Find the Create Dataset for Segmentation job in the list, select the action menu, and then select **Save As**.
3. Enter a unique name and API name for the definition, and then save your changes.
    
    Copy and save the API name so that you can update the writeback object node.
4. If needed, edit the Data Processing Engine definition.
5. Update the writeback object for the Data Processing Engine definition.
    1. Find the cloned Data Processing Engine definition in the list and select it.
    2. Select the Create Dataset Writeback object node, and then select **Configure**.
    3. In the Dataset Name field, enter the API name of the Data Processing Engine definition.
    4. Save your changes.
6. [Activate the cloned Data Processing Engine definition](https://help.salesforce.com/s/articleView?id=ind.dpe_activate.htm&language=en_US).
7. [Run the activated Data Processing Engine definition](https://help.salesforce.com/s/articleView?id=ind.dpe_run_definitions.htm&language=en_US) to create the initial dataset.

## Create an Actionable List Definition

Create an actionable list definition that connects your data processing engine dataset to actionable segmentation. The definition serves as the template for your account segments.

1. From Setup, in the Quick Find box, find and select **Actionable Segmentation Settings**.
2. Select **Use Existing Data Processing Engine Definition**.
3. In the Create Actionable List Definition window, enter these values.
    
    1. Enter a unique name for the list definition.
    2. In the Object field, select **Account**.
    3. In the Type field, find and select **Healthcare Provider List**.
    4. Search for and select the Data Processing Engine definition that you created in the previous steps.
    
    Only Data Processing Engine definitions that meet the required criteria are listed.
4. Save the actionable list definition.
5. Complete the required actionable list definition configurations, including [visible columns](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_select_columns.htm&language=en_US), [display formats](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_display_format.htm&language=en_US), and [member statuses](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_configure_listmember_status.htm&language=en_US).
6. [Configure actionable list member statuses](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_configure_listmember_status.htm&language=en_US).
7. [Activate actionable list definitions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_activate_list_definition.htm&language=en_US).

## Create an Account Segment

Define an account segment by creating an actionable list of type Healthcare Provider List.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Sample Limits**, and then **Segmentation**.
3. Select **Manage Segmentation**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note From the App Launcher, you can also find and select **Actionable Lists**.
    
    The Actionable Lists page opens.
4. On the Actionable Lists page, create a new actionable list.
5. In the New Actionable List window, enter these values.
    1. Enter a unique name for the actionable list.
    2. In the List Definition field, select an actionable list definition of type Healthcare Provider List.
6. Click **Next**.
7. Complete [the remaining setup steps](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_lists.htm&language=en_US).

After you create an account segment, return to the Sample Limits tile in the Admin Console to initialize sample limits for those accounts.

#### See Also

- [Create an Actionable List Definition](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_list_definition.htm&language=en_US)
- [Create Actionable Lists From List Definitions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_lists.htm&language=en_US)
- [Initialize Sample Limits for Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_initialize_job.htm&release=264.0.0&type=5 "To initialize the sample limit templates that are assigned to healthcare professional (HCP) and healthcare organization (HCO) accounts for the first time, run the Assign Sample Limit Templates to Accounts job. When you initialize the templates, provider sample limit records are created for each account and product based on the sample limit template and rules.")