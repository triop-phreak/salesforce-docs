---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1ce9621505b40cf67dd18a9e8f592e6136b01137c9539cd7cd2d43cadecef14
title: Considerations for Creating a PDF Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_pdf_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_pdf_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab329e3ef367f3b572e6620bd4b4ef15bc43dce1a2764bb5a81014deab58379c
description: Configure the print layout of PDF reports and print engine settings in Visual Studio Code-based Modeler. The Consumer Goods offline mobile app framework uses these settings to generate PDF reports. Sales reps and sales managers use PDF reports to share important sales information.
products:
  - Consumer Goods
release: "264"
---
# Considerations for Creating a PDF Report

Configure the print layout of PDF reports and print engine settings in Visual Studio Code-based Modeler. The Consumer Goods offline mobile app framework uses these settings to generate PDF reports. Sales reps and sales managers use PDF reports to share important sales information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

On the Displays custom card, you can use PDF reports to share information such as:

- Overview of current product displays at a store
- List of the manufacturer’s product displays
- List of the competitors’ product displays

To trigger and generate PDF reports in the CG Cloud offline mobile app:

- Create a PrintLayoutV2 contract in Modeler.
- Add a menu and a menu item to generate a PDF report.
- Implement the process adaptations for print action.

To create the layout for a store display PDF report:

- Create a table that lists the current product displays in a store.
- Create filtered lists to show the manufacturer’s and competitors’ product displays in a store.

The generated PDF report shows the Current Display table and the Own Displays and Competitor Displays filtered lists.

![The PDF report showing the details of current displays, other displays, and competitor displays.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/pdf_preview.png)