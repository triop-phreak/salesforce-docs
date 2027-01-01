---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f06966568f7b42981d7ef375d1d604ebe213074510149aab6f93dc3297f64ac
title: Test the PDF Report Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/test_the_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.test_the_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd3153423b7afd0f89cd60918ea03fa3b37508ff55ae358514602ad23a1e792a
description: After you configure the store display PDF report in Visual Studio Code-based Modeler and set up its layout, generate the PDF report. Test the generated report on a mobile device.
products:
  - Consumer Goods
release: "264"
---
# Test the PDF Report Generation

After you configure the store display PDF report in Visual Studio Code-based Modeler and set up its layout, generate the PDF report. Test the generated report on a mobile device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52381e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52381e63 ">To test the change:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52381e63 ">CG Cloud Developer AND Admin</td>

          </tr>
        </tbody>
      </table>

1. Open Visual Studio Code-based Modeler.
2. In your Modeler workspace, do the following:
    1. [Create a PrintLayoutV2 Contract](https://help.salesforce.com/s/articleView?id=ind.create_a_printlayoutv2_contract.htm&release=264.0.0&type=5 "To show PDF reports in the Consumer Goods offline mobile app and to print those reports, create a PrintLayoutV2 contract in Visual Studio Code-based Modeler .")
    2. [Implement a Menu to Generate PDF Reports for Store Displays](https://help.salesforce.com/s/articleView?id=ind.implement_a_menu_to_generate_pdf_reports_for_store_displays.htm&release=264.0.0&type=5 "Configure the MyDisplay_DisplayDetailsUI.userinterface.xml contract to create a menu in the Displays cockpit card of the Consumer Goods offline mobile app. This new menu shows the button to generate PDF reports for store displays.")
    3. [Configure the Event Handler](https://help.salesforce.com/s/articleView?id=ind.configure_the_event_handler.htm&release=264.0.0&type=5 "Create an event handler in the MyDisplay_DisplayDetailsProcess.processflow.xml contract to handle the print PDF event. An event handler is a callback routine that dictates the action that follows an event. For example, to see a PDF report, a sales rep taps the Print PDF button on the Consumer Goods offline app. Here, the button-tapping action is an event, and the generation of PDF report is an event handler.")
    4. [Configure the PrintV2 Action](https://help.salesforce.com/s/articleView?id=ind.configure_the_printv2_action.htm&release=264.0.0&type=5 "Create an action named PrintV2 in the MyDisplay_DisplayDetailsProcess.processflow.xml contract to trigger PDF report generation in the Consumer Goods offline mobile app.")
    5. [Create a Table for the Current Display Fields](https://help.salesforce.com/s/articleView?id=ind.create_a_table_for_the_current_display_fields.htm&release=264.0.0&type=5 "Create a table in the print layout to show the current display products in a store. You can see details, such as the name and description of the products, the customer, the type, and the competitor.")
    6. [Create a Filtered List for Product Displays](https://help.salesforce.com/s/articleView?id=ind.create_a_filtered_list_for_own_and_competitor_displays.htm&release=264.0.0&type=5 "Create filtered lists in print layout to show the product displays of manufacturer and competitors in a store. You can see details, such as the name and description of the products, and the number of competitor displays.")
3. Save all changes.
4. To check for validation errors, build your contracts by running `sf mdl build`.
5. To test the generated report, restart the Consumer Goods offline mobile app.
6. On the Your Day cockpit, tap to open a display record on the Displays cockpit card.
    
    You can see the Print PDF button on the Display Details screen.
    
    ![The Print PDF button on the Display Details screen of the Consumer Goods offline mobile app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/print_pdf.png)
7. To generate the PDF report for the display, tap the Print PDF button.
    
    You can see the report on the CG offline mobile app UI.
    
    ![The PDF report generated on the Consumer Goods offline mobile app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/pdf_preview.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note To share the report with others, tap ![share](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/share.png).