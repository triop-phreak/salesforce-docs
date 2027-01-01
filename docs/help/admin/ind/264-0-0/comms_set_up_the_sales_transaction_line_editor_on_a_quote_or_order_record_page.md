---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05cf0e55b25950a4c318f454399ea979a6a83d9e685f692bab7a9ccaead9e66d
title: Set Up the Sales Transaction Line Editor on a Quote or Order Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_the_sales_transaction_line_editor_on_a_quote_or_order_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_the_sales_transaction_line_editor_on_a_quote_or_order_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09caa553c12c4759f771450b462428b0023f056eed27d5f72b59cd44b1c9e816
description: The Sales Transaction Line Editor provides a streamlined, single-grid layout that improves performance at scale. This helps sales reps organize, edit, and review transactions efficiently. Add and customize the line editor to manage how quote or order line items appear in the grid.
release: "264"
---
# Set Up the Sales Transaction Line Editor on a Quote or Order Record Page

The Sales Transaction Line Editor provides a streamlined, single-grid layout that improves performance at scale. This helps sales reps organize, edit, and review transactions efficiently. Add and customize the line editor to manage how quote or order line items appear in the grid.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46930e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46930e34 ">To set up Sales Transaction Line Editor:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46930e34 ">Manage Revenue Cloud</td>

          </tr>
        </tbody>
      </table>

1. Go to a quote or order record page.
2. From the Setup menu, select **Edit Page**.
    
    The record page opens in the Lightning App Builder.
3. Click the **Tabs** component.
4. Remove the Transaction Line Editor from the tabs, if you’ve implemented it in Spring ‘26 or before.
5. Click **Add Tab** in the Tabs component properties.
6. Customize a tab by clicking it in the properties pane. Select a different standard label, or click **Custom** and enter the tab name.
7. Drag the Sales Transaction Line Editor component to the tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note We recommend that you add the Sales Transaction Line Editor to the default tab on a quote or order record pages. This makes sure that the editor loads along with the page, rather than only when you switch to another tab.
8. Customize the line editor component.
    1. Under Display Columns, click **Select...**.
    2. Select the columns (fields) to show in the line editor.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_important.png)
        
        Important Make sure to add the **\[Quote Recipient Group\].Name** and **\[Quote Line Item Recipient\].Name** columns.
    3. If needed, select **Show product quick add** and **Show side panel when users click a record link**.
    4. To show fields on the side panel, move the fields to the **Selected** section, and arrange them in your preferred order.
9. Save your changes and activate the record page.

#### See Also

- [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&language=en_US)
- [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&language=en_US)