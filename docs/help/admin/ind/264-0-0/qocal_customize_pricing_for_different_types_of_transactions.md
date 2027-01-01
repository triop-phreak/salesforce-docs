---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ccc346b0bada1d1118bb4db3430ef0d8b29d86140700dd3b91b291e4f5f874f
title: Pricing Customization for Different Transaction Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_customize_pricing_for_different_types_of_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_customize_pricing_for_different_types_of_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c079bc0914edec91c638e68502ba5804db7e1e38e20cfc54defa55de54bd7f84
description: Link custom fields to different pricing procedures to show unique prices based on the transaction type. For example, B2B customers receive volume discounts while B2C customers see standard pricing.
products:
  - Revenue Cloud
release: "264"
---
# Pricing Customization for Different Transaction Types

Link custom fields to different pricing procedures to show unique prices based on the transaction type. For example, B2B customers receive volume discounts while B2C customers see standard pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40864e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40864e69 ">To create pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40864e69 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40864e69 ">To create Sales Transaction Type records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40864e69 ">Manage <span>Revenue Cloud</span></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40864e69 ">To create custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40864e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40864e69 ">To add field-level security to profiles or permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40864e69 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40864e69 ">To create Flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40864e69 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

## Before You Begin

Before you begin, create a pricing procedure and custom field for your use case. Also, create a custom field on the transaction object that your sales reps can select to trigger the pricing procedure.

1. Create a pricing procedure.
    
    See [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US)
2. Create a custom checkbox field and add it to the transaction object page layouts.
    
    See [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US).

## Create a Sales Transaction Type

1. From the App Launcher, find and select **Sales Transaction Types**.
2. Click **New**.
3. Enter a name for your sales transaction type.
    
    For example, B2C\_Sales\_Transaction
4. Select you new pricing procedure.
5. Save your changes.
6. Note the ID of the sales transaction type from the URL.
    
    For example, if your URL is `https://<your-instance>.force.com/lightning/r/SalesTransactionType/1ChDU000000000L0AQ/view`, the ID is `1ChDU000000000L0AQ`

## Link the Custom Field and Sales Transaction Type With a Flow

Trigger the pricing procedure when sales reps select the custom field using a Flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start from Scratch** and click **Next**.
4. Select **Record-Triggered Flow** and click **Create**.
5. Select an object. For example, you can select Quote or Order.
6. Select **A record is created or updated** for the trigger configuration.
7. In the Set Entry Conditions section, specify these details.
    1. Condition Requirements: All Conditions Are Met (AND)
    2. Field: Select the custom field that you’ve created. For example, B2C\_Sales\_Transaction
    3. Operator: Equals
    4. Value: True
8. Select **Only when a record is updated to meet the condition requirements** for the run frequency.
9. Select **Fast Field Updates**.
10. Add an Update Records element and map the Sales Transaction TypeID to the ID you noted earlier.
11. Give your flow a name and activate it.