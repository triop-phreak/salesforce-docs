---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d172ae49a7d5f177b8d48d737d4c3b053fd955668c102c95912c8d322bf253f0
title: Considerations for Process Adaptations for Print Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/implement_process_adaptations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.implement_process_adaptations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 682e4febeaa1afef3761b5d0dcee2400925c02f2efb395954533548a3b611a19
description: Configure business process adaptations in Visual Studio Code-based Modeler to generate PDF reports in the Consumer Goods offline mobile app. In the MyDisplay_DisplayDetailsProcess.processflow.xml contract, create an event handler to handle the printPDF event. Next, trigger the PrintV2 action on the Display module of the app to generate the PDF reports. Lastly, test the results on a mobile device.
products:
  - Consumer Goods
release: "264"
---
# Considerations for Process Adaptations for Print Action

Configure business process adaptations in Visual Studio Code-based Modeler to generate PDF reports in the Consumer Goods offline mobile app. In the MyDisplay\_DisplayDetailsProcess.processflow.xml contract, create an event handler to handle the printPDF event. Next, trigger the PrintV2 action on the Display module of the app to generate the PDF reports. Lastly, test the results on a mobile device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Some backend processes are triggered when a sales rep taps a button to generate PDF reports in the Consumer Goods offline mobile app.

![The backend processes that occur when a sales rep taps a button on the Consumer Goods offline mobile app to create a PDF report.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/implement_process_adaptations.png)

## View

The new menu creates an event that ensures sales reps view the button to generate the PDF report on the app UI. The display process handles the event and the event’s visibility is bound to a business object method.

## Controller

The controller handles the print action and calls the method to print the PDF report.

## Model

The model determines the business objects and the business methods and invokes the framework method to print the PDF report.

- **[Configure the Event Handler](https://help.salesforce.com/s/articleView?id=ind.configure_the_event_handler.htm&release=264.0.0&type=5)**  
    Create an event handler in the MyDisplay\_DisplayDetailsProcess.processflow.xml contract to handle the print PDF event. An event handler is a callback routine that dictates the action that follows an event. For example, to see a PDF report, a sales rep taps the Print PDF button on the Consumer Goods offline app. Here, the button-tapping action is an event, and the generation of PDF report is an event handler.
- **[Configure the PrintV2 Action](https://help.salesforce.com/s/articleView?id=ind.configure_the_printv2_action.htm&release=264.0.0&type=5)**  
    Create an action named PrintV2 in the MyDisplay\_DisplayDetailsProcess.processflow.xml contract to trigger PDF report generation in the Consumer Goods offline mobile app.