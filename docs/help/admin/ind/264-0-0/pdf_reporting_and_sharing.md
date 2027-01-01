---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7883eb23e6a3669257cbd74a79729d5b3073d95e0e7765a1d791f1a699094c3b
title: PDF Reporting and Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pdf_reporting_and_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pdf_reporting_and_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f96683d9d5dd9ab15ff21be9c660a47a89b0f9c55f5b4b8ad49c56fb8ef8637e
description: Use Visual Studio Code-based Modeler to create PDF reports for important sales data, such as product displays or order details. During store visits, sales reps use the Consumer Goods offline mobile app to record data, such as the manufacturer’s product displays, the competitors’ product displays, and orders received. Going through the captured data to find the right information takes much time and effort. So, Salesforce developers and customizers use Visual Studio Code-based Modeler to create contracts and handprint layouts to present the collected data in PDF reports. You can generate and share PDF reports on mobile devices and the simulator app.
products:
  - Consumer Goods
release: "264"
---
# PDF Reporting and Sharing

Use Visual Studio Code-based Modeler to create PDF reports for important sales data, such as product displays or order details. During store visits, sales reps use the Consumer Goods offline mobile app to record data, such as the manufacturer’s product displays, the competitors’ product displays, and orders received. Going through the captured data to find the right information takes much time and effort. So, Salesforce developers and customizers use Visual Studio Code-based Modeler to create contracts and handprint layouts to present the collected data in PDF reports. You can generate and share PDF reports on mobile devices and the simulator app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

PDF reports are modeled in a way similar to HTML syntax. The data to show in the reports is bound as parameters to the Print action in the Process module in Visual Studio Code-based Modeler. You can create the report labels in the report definition section of the print layout contract. And you can save PDF reports in the app and attach them to Salesforce objects, such as Order.

PDF reports offer many benefits to sales reps and sales managers. For example, sales reps can print PDF reports for orders and capture digital signatures from the store managers. Sales managers can analyze the sales data in PDF reports and make better business decisions.

- **[Prerequisites](https://help.salesforce.com/s/articleView?id=ind.prerequisites.htm&release=264.0.0&type=5)**  
    Before you create PDF reports, install and set up the Consumer Goods Cloud managed package and other apps. Next, create the Displays custom card in Your Day cockpit.
- **[Considerations for Creating a PDF Report](https://help.salesforce.com/s/articleView?id=ind.create_a_pdf_report.htm&release=264.0.0&type=5)**  
    Configure the print layout of PDF reports and print engine settings in Visual Studio Code-based Modeler. The Consumer Goods offline mobile app framework uses these settings to generate PDF reports. Sales reps and sales managers use PDF reports to share important sales information.
- **[Create a PrintLayoutV2 Contract](https://help.salesforce.com/s/articleView?id=ind.create_a_printlayoutv2_contract.htm&release=264.0.0&type=5)**  
    To show PDF reports in the Consumer Goods offline mobile app and to print those reports, create a PrintLayoutV2 contract in Visual Studio Code-based Modeler .
- **[Implement a Menu to Generate PDF Reports for Store Displays](https://help.salesforce.com/s/articleView?id=ind.implement_a_menu_to_generate_pdf_reports_for_store_displays.htm&release=264.0.0&type=5)**  
    Configure the MyDisplay\_DisplayDetailsUI.userinterface.xml contract to create a menu in the Displays cockpit card of the Consumer Goods offline mobile app. This new menu shows the button to generate PDF reports for store displays.
- **[Considerations for Process Adaptations for Print Action](https://help.salesforce.com/s/articleView?id=ind.implement_process_adaptations.htm&release=264.0.0&type=5)**  
    Configure business process adaptations in Visual Studio Code-based Modeler to generate PDF reports in the Consumer Goods offline mobile app. In the MyDisplay\_DisplayDetailsProcess.processflow.xml contract, create an event handler to handle the printPDF event. Next, trigger the PrintV2 action on the Display module of the app to generate the PDF reports. Lastly, test the results on a mobile device.
- **[Create a Table for the Current Display Fields](https://help.salesforce.com/s/articleView?id=ind.create_a_table_for_the_current_display_fields.htm&release=264.0.0&type=5)**  
    Create a table in the print layout to show the current display products in a store. You can see details, such as the name and description of the products, the customer, the type, and the competitor.
- **[Create a Filtered List for Product Displays](https://help.salesforce.com/s/articleView?id=ind.create_a_filtered_list_for_own_and_competitor_displays.htm&release=264.0.0&type=5)**  
    Create filtered lists in print layout to show the product displays of manufacturer and competitors in a store. You can see details, such as the name and description of the products, and the number of competitor displays.
- **[Test the PDF Report Generation](https://help.salesforce.com/s/articleView?id=ind.test_the_change.htm&release=264.0.0&type=5)**  
    After you configure the store display PDF report in Visual Studio Code-based Modeler and set up its layout, generate the PDF report. Test the generated report on a mobile device.

#### See Also

- [Usecase: Modify an Order Report and Generate PDF Preview](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_generate_print_usecase.htm&type=5&language=en_US)