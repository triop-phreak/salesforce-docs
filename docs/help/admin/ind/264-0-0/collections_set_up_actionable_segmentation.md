---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d3c32e71f68ab13c471bf6d40575366bf74620289c26d148219f773ad3559b8
title: Set Up Actionable Segmentation for Collections and Recovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_set_up_actionable_segmentation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_set_up_actionable_segmentation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99f4cfad4e859b38d55815bc1a28637902e7311a78e7f07669a9d13ff985128e
description: Enable Actionable Segmentation, which helps you segment similar client profiles, curate them, and design timely and personalized client outreach programs. Create actionable list definitions by using the Collection Plan and related objects. Your collections managers can use these list definitions to create prioritized lists of collection plans, and plan collections activities more effectively.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Actionable Segmentation for Collections and Recovery

Enable Actionable Segmentation, which helps you segment similar client profiles, curate them, and design timely and personalized client outreach programs. Create actionable list definitions by using the Collection Plan and related objects. Your collections managers can use these list definitions to create prioritized lists of collection plans, and plan collections activities more effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6737e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6737e68 ">Create and run actionable list definitions:</td>



            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6737e68 ">
              <p>Actionable Segmentation</p>
              <p>AND</p>
              <p>Data Pipelines Base User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Query for Data Pipelines</p>
            </td>

          </tr>
        </tbody>
      </table>

Create actionable list definitions that help you ‌build datasets containing collection plan records by joining information across Collection Plan and related objects. For example, to create a list of collection plans of high-risk borrowers, create a dataset containing such records by performing cross-object joining of Collection Plan, Collection Plan Reason, Account, Contact, Financial Account, and other related objects.

Create an actionable list definition by creating a Data Processing Engine definition. In the Data Processing Engine definition, you can specify cross-object join criteria to transform the data in the format you want. After you save, activate, and run a Data Processing Engine definition, a dataset is created. The dataset is saved in a shared space in Salesforce, which is associated with the actionable list definition.

After the actionable list definition is created, you can configure the columns and list member statuses, and then activate the actionable list definition. After an actionable list definition is activated, it’s available for your collection managers to create prioritized lists of collection plans.

1. [Enable Actionable Segmentation](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_enable_feature.htm&language=en_US).
2. [Set tab visibility and assign object permissions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_tab_visibility.htm&language=en_US).
3. [Create an actionable list definition](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_list_definition.htm&language=en_US) by using the Collection Plan and related objects.
    
    The definition helps you transform data available in your Salesforce org and write back the transformation results as a new dataset.
4. [Select default visible columns for actionable lists](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_select_columns.htm&language=en_US).
    
    The dataset associated with an actionable list definition contains records that you can use as a data source to create actionable lists. Select the fields from this dataset to be visible as default columns in the actionable list and set their display order.
5. [Set the display format for actionable list columns](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_display_format.htm&language=en_US).
    
    Set the format of dataset fields, and change the order in which these fields appear in actionable lists. The formatting and reordering capability helps collection managers to visualize data easily.
6. [Configure list member status values](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_configure_listmember_status.htm&language=en_US) to represent the status of client engagement activities planned for list members. For example, if a client engagement activity is to call list members, the various call status values are Successful, Failed, Busy, No-Answer, and Canceled. You can add values and icons that best represent these status values.
7. To make the actionable list definition available for your collection managers to create actionable lists, [activate the definition](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_activate_list_definition.htm&language=en_US).
    
    You can activate an actionable list definition only after you configure default visible columns and list member status values. After you activate and run a data processing engine definition, a dataset is created and saved in a shared space in CRM Analytics.
8. To ensure the dataset is refreshed periodically so that it contains the latest records, [run the data processing engine definition by using a schedule-triggered flow](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_refresh_datasets.htm&language=en_US).