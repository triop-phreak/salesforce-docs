---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 846f36dbcad1243e3d1fe2c9fe493dd79ab0b84bb5804f91433cbad4ccd139b9
title: Add and Customize the Transaction Line Editor or Sales Transaction Line Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_customize_transaction_line_editor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_customize_transaction_line_editor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34cf01b90750e627b7ebe70542cfa0dd956c6c193664c058b3d8e1f86b64f2fc
description: To help sales reps to view and manage quote and order line items efficiently, add the Transaction Line Editor or Sales Transaction Line Editor (STLE) to the page layout and customize the fields that the editor shows. We strongly recommend using STLE because its streamlined, single-grid layout improves performance at scale and provides access to the latest capabilities in Transaction Management. The Transaction Line Editor remains available, but it’s no longer being enhanced.
products:
  - Revenue Cloud
release: "264"
---
# Add and Customize the Transaction Line Editor or Sales Transaction Line Editor

To help sales reps to view and manage quote and order line items efficiently, add the Transaction Line Editor or Sales Transaction Line Editor (STLE) to the page layout and customize the fields that the editor shows. We strongly recommend using STLE because its streamlined, single-grid layout improves performance at scale and provides access to the latest capabilities in Transaction Management. The Transaction Line Editor remains available, but it’s no longer being enhanced.

The Sales Transaction Line Editor helps:

- Organize quotes and orders by using nested groups and group ramps.
- Perform bulk actions such as editing fields, updating discounts, or deleting selected line items or groups.
- Filter and sort items across groups.
- View and edit group details in the side panel.

The line editors show as Quote Line Items on the Quote page and as Order Products on the Order page. To access this component, users need an Revenue Cloud permission set, such as Assetize Order or Price and Tax Calculation for Quoting.

The line editors use the Transaction Line Progress Indicator component to:

- Show the progress of line item additions and changes.
- Show informational and error messages.
- Support the browse catalogs functionality.

After you add a line editor to the page layout, add the Transaction Line Progress Indicator component. For more context about the Transaction Line Progress Indicator, see [Transaction Line Progress Indicator Component](https://help.salesforce.com/s/articleView?id=004269015&type=1&language=en_US).

1. Add the component to a quote or order page.
    1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
    2. For Quote Record Page, click **Edit**.
    3. Click the **Tabs** component.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note We recommend that you add the Transaction Line Editor or Sales Transaction Line Editor to the default tab on quote or order record pages. This addition makes sure that the editor loads along with the page, rather than only when you switch to another tab.
    4. In the Tabs component's Page panel, click **Add Tab**.
    5. In the Page panel, click the tab item that you added, and then select **Lines** as the tab label.
    6. On the canvas, click the **Lines** tab.
    7. Drag the Transaction Line Editor or Sales Transaction Line Editor component to the tab.
    8. Drag the Transaction Line Progress Indicator component above the line editor.
2. Customize the line editor component.
    1. Highlight the component.
    2. Under Display Columns, click **Select...**.
        
        Select the columns (fields) that you want to show on the line editor. See [Select Fields for the Line Editor](https://help.salesforce.com/s/articleView?id=ind.qocal_select_fields_for_the_line_editor.htm&language=en_US).
    3. If needed, select the **Show product quick add** and the **Show side panel when users click a record** link options.
    4. To show fields on the side panel, move the fields to the Selected section and arrange them in your preferred order.
        
        The side panel shows up to 200 product attributes for each quote line, sorted alphabetically by their definition name. It shows only attributes that aren't marked hidden in Product Catalog Management. See [Working with Product Attribute Fields](https://help.salesforce.com/s/articleView?id=ind.product_catalog_attribute_fields.htm&type=5&language=en_US).
    5. If you're using STLE and ramp deals for groups, select fields to display in the View Ramp Details and Edit Ramp Schedule window.
    6. Save your changes.
    7. [Activate the page](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&language=en_US) and select a form factor.

You can further customize the page to set the placement and sequence of the action buttons. See [Configure the Placement and Sequence of Action Buttons in Line Editor](https://help.salesforce.com/s/articleView?id=ind.qocal_configure_placement_of_action_buttons.htm&language=en_US).

- **[Select Fields for the Line Editor](https://help.salesforce.com/s/articleView?id=ind.qocal_select_fields_for_the_line_editor.htm&release=264.0.0&type=5)**  
    Select line-level fields, group fields, and related record fields in the Display Columns to manage which fields appear in the line editor.
- **[Adjustment Type Column](https://help.salesforce.com/s/articleView?id=ind.qocal_adjustment_type_column.htm&release=264.0.0&type=5)**  
    The Adjustment Type column merges multiple adjustment fields into a single column so that sales reps can make pricing adjustments more efficiently.
- **[Turn On Auto-Refresh for the Sales Transaction Line Editor and Transaction Summary](https://help.salesforce.com/s/articleView?id=ind.qocal_auto_refresh_stle_transaction_summary_help.htm&release=264.0.0&type=5)**  
    Keep your sales reps focused on closing deals instead of reloading pages. To turn on auto-refresh for Sales Transaction Line Editor (STLE) and Transaction Summary, set up Change Data Capture for the quote and order objects. The auto-refresh feature captures changes made outside STLE, including record pages, flows, Apex triggers, and Agentforce actions. After it's turned on, sales reps see accurate line items right away, helping them work with confidence and complete quotes and orders faster.