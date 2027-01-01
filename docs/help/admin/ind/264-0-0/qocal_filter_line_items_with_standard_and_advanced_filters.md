---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8ce864b17c47980720d621e3bb0e56e095ded0b4aa8daf9198803722b438621
title: Manage Product Visibility with Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_filter_line_items_with_standard_and_advanced_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_filter_line_items_with_standard_and_advanced_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a48a8b6e856ea99807425ce9cff124a7f21da7d8da19e11e787d4aeb46f59163
description: Use predefined and advanced filters to control which quote or order line items appear in the line editor. Filtering helps sales representatives manage complex quotes by focusing on specific product groups or line item statuses.
products:
  - Revenue Cloud
release: "264"
---
# Manage Product Visibility with Filters

Use predefined and advanced filters to control which quote or order line items appear in the line editor. Filtering helps sales representatives manage complex quotes by focusing on specific product groups or line item statuses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22942e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22942e72 ">To use the Transaction Line Editor or Sales Transaction Line Editor:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22942e72 ">
              <p>Manage <span>Revenue Cloud</span></p>
              <p>AND</p>
              <p>Create Orders from Quotes permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Price and Tax Calculation for Quoting</p>
            </td>

          </tr>
        </tbody>
      </table>

Predefined filters provide quick access to specific line categories, such as all lines, ramped lines, errored lines, or unconfigured lines. For more granular control, advanced filters provide up to 5 custom conditions based on fields from the Quote Line Item or Order Product objects. These conditions support various operators—such as Equals, Contains, or Greater Than—depending on the data type of the selected field. To target specific sections of a complex quote, apply these conditions to all groups or selected subgroups.

Filter quote or order line items to refine the list of visible products and streamline the quoting process:

1. Open the Sales Transaction Line Editor and click the filter icon.
2. Select a filter option based on your needs.
    - Select a predefined category: All Lines, Errored Lines, Ramped Lines, or Unconfigured Lines.
    - Select advanced filters to define custom conditions.
3. In the Advanced Filters panel, set the filter scope. For Filter by Group, select **All Groups** or specific groups.
4. Click **Add Filter** and define the condition by selecting a field, an operator, and a value.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note
    
    - To filter by a field from a related record, select the field from the field list. Related record fields include the relationship field name in brackets, such as \[Product ID\] Product Name.
    - Advanced filters support fields from records directly related to the Quote Line Item or Order Line Item. Fields that require more than one relationship aren't available for filtering
    - Filter only by fields that are available to the line editor. If a field isn't listed, add it as a column in the line editor.
    - For picklist fields, select one or more picklist values.
5. Add up to 5 conditions and use Add Filter Logic with `AND` or `OR` operators to refine the results.
6. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note
    
    - If you apply a field-level column filter and a predefined or advanced filter, the most recently applied filter takes precedence.
    - When advanced filters are applied, sorting applies only to the filtered results.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note When you apply advanced filters, sorting applies only to the filtered results.
    
    The line editor applies the filter and shows only the matching line items.
7. To clear the active filter, click **Remove Filter**. To clear all conditions in the panel, click **Remove All**.

- **[Advanced Filter Operators](https://help.salesforce.com/s/articleView?id=ind.qocal_operators_for_advanced_filters.htm&release=264.0.0&type=5)**  
    Select an operator to define how the system evaluates field values. Available operators vary by the field's data type.