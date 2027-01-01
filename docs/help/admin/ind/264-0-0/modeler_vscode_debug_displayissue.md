---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb05f1f66579062cb60a618ae9d7f63059c10e9915c51e2ba1b365a55934f244
title: Debug an Issue in the Display of a Custom Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_debug_displayissue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_debug_displayissue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14febc717906cdaa4566f64df3484559e7dd619305923dff21282b22d2e342fe
description: Debug an issue in the display of a CustomerPOS card added to the store cockpit.
products:
  - Consumer Goods
release: "264"
---
# Debug an Issue in the Display of a Custom Card

Debug an issue in the display of a CustomerPOS card added to the store cockpit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in Professional, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15846e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15846e55 ">To debug an issue:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15846e55 ">CGCloud Business Admin, Customizer</td>

          </tr>
        </tbody>
      </table>

You create a customized CustomerPOS display card and add the card to the store cockpit in the Modeler app. The CustomerPOSCard uses the getCustomerPOSForCard function on the LoCustomerPOSCard list object to show the various POS values.

1. Open the Modeler app, and then go to the Store Cockpit in the Modeler simulator.
2. Open Google Chrome, and from the Source tab of Chrome DevTools, go to the console section.
3. To debug the framework, select the thread as **Engine** in the console section of the Source Tab.
    
    The image shows the Engine thread on the console section of the Source tab.
    
    ![Engine Thread on Source Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_source_engine.png)
4. Go to the Customer POS card in the Store Cockpit in the Modeler app.
5. To examine the list object (LoCustomerPOSCard), from the Source tab’s menu, select **Open File**, or press Command+P (macOS) or Control+P (Windows).
6. Enter this command:
    
    `Open LoCustomerPOSCard`
    
    The image shows the function files of the LoCustomerPOSCard object.
    
    ![Open Customer POS Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_open_customer_pos_card.png)
7. To open the function file, find and double-click the LoCustomerPOSCard.getCustomerPOSForCard.js file.
8. To debug the issue, add breakpoints to the appropriate line numbers.
    
    The image shows the breakpoints in the getCustomerPOSForCard function file of the LoCustomerPOSCard object.
    
    ![Add Breakpoints](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_add_breakpoints.png)
9. Reload the app in the simulator, and then go to the store cockpit.

The simulator stops the business flow at the breakpoints specified so that you can debug the issue.

Use the navigation buttons, such as play, step over, step in, or step out during debugging. You can enter a validation command to the source object in the console wherever needed.