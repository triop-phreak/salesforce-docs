---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93aed8a9ef24e7b0f1a126f1c9b1038028d2085514f05c51669dbd1214e720e2
title: Set the Display Format for Actionable List Columns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_display_format.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_display_format.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3022218eb38f56bcef35a913f71d1abeafa3415384ec72620e62f6d158d0e453
description: Set the format of dataset fields, and change the order in which these fields appear in actionable lists. The formatting and reordering capability helps list creators to visualize data easily.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set the Display Format for Actionable List Columns

Set the format of dataset fields, and change the order in which these fields appear in actionable lists. The formatting and reordering capability helps list creators to visualize data easily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7447e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7447e60 ">To set the display format for actionable list columns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7447e60 ">
              <p style="margin-bottom:0;">Actionable Segmentation</p>
            </td>

          </tr>
        </tbody>
      </table>

Easy visualization of data helps list creators apply filter criteria efficiently to select dataset records according to business requirements. For example, when creating an actionable list of high net worth individuals from New York, show the annual revenue values with the appropriate currency and number formatting relevant to the locale.

1. From Setup, in the Quick Find box, enter Actionable Segmentation, and then select **Actionable Segmentation Settings**.
2. Click the action menu of an actionable list definition, and select **Edit Column Display Format**.
3. Check the suggested column formats and if suitable, click **Apply Suggestions**. Otherwise, you can select a different column format for each of these fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note Saving the wrong format for a column results in an uninterpretable or empty field.
4. Select the filter input format as either text or multi-select picklist based on the dataset column.
    - The multi-select picklist format helps the list creators to choose multiple distinct values when defining filters on the List builder page. For example, if the dataset column is Billing City, then list creators can easily define filters to filter Accounts with billing city such as New York or Chicago or London or Delhi or Singapore.
    - Select the multi-select picklist format for columns requiring multiple value selections based on business need.
    - The multi-select picklist format supports all column formats except for date, number, currency, and percent.
    - The multi-select picklist format can list up to 1000 distinct values. If the count of distinct values exceeds 1000, the filter input format resets to text.
    - List creators can select a maximum of 5 values when defining filters on the List Builder page.
    - The multi-select picklist format leverages API calls enabled by the Query for Datapipelines User permission set, which has a monthly API call limit per Salesforce org. Exercise caution when using the multi-select picklist format. For more information on the monthly API call limit, see [Actionable Segmentation Limits and Considerations](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_limits.htm&release=264.0.0&type=5 "While creating actionable list definitions and actionable lists, keep the limits and limitations in mind.").
5. Save the changes.