---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbf1321ee6b290689df368d0778128de187d0ea0c01f2f421f5d723be17619f3
title: Create a Query User Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_create_query_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_create_query_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7b67cfd27424c7fb3609ed5cf88c3de54b8b2a4743426cd7a6036cbf696c089
description: Query UI is the user interface (UI) that shows the grid filters.
products:
  - Consumer Goods
release: "264"
---
# Create a Query User Interface

Query UI is the user interface (UI) that shows the grid filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106882e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106882e66 ">To create a query UI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106882e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Custom Metadata Types.**
2. For Query UI, click **Manage Records**.
3. Click **New**.
4. Add a label.
5. To display the filters on the grid in a sequence, enter a unique number as order.
    
    Ensure that the number is unique by checking the order of other query UIs added to a query definition. The lowest-ordered filter appears on the left.
6. To enter a custom label for the filter, select **Is Custom Label**, and enter a custom label.
7. To disable the filter, select **Is Read Only**.
8. Select a query definition.
9. Select a UI type.
    - DatePicker
    - Check box
    - Multi-Select Picklist
10. If the UI type is DatePicker, enter a default value.
    
    You can set fields from contextual objects in the format: `[Context].<fieldname>`.
11. To identify the Apex method that executes the logic to generate picklist values, enter a condition function.
12. If the UI type is Check box or Multi-Select Picklist, perform these steps.
    1. Select a query condition, and to make the condition visible in the UI, select **Visible**.
    2. Select a query parameter.
        
        In the grid, all instances of {n} are replaced with the corresponding values of the configured query parameter record.
13. If the UI type is Multi-Select Picklist, in the Data Source for UI, perform these steps.
    1. Select **Use Client Side Data Source**.
        
        When you use this filter, the picklist options are pulled from the data source table.
    2. Enter the API name of the field that is the picklist option on the data result.
    3. In Dynamic Data Source, select a query definition.
        
        This field establishes a sub query relationship and determines the data source or sub query to fill the picklist options.
    4. To manually fill the picklist options, select **Use Manual Data Source** and enter the values.
14. Save your changes.