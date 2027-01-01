---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51edde69f1b10c84d86a09b1367181cd5a7ba3005f086915a4275c26081b3530
title: Debug an Issue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_debug_issue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_debug_issue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a0ae15016f56843f8644500e64c4748a4a71297afcddde56a5f5c48c156b2f3
description: You can debug an issue by using the simulator app in VS Code based Modeler.
products:
  - Consumer Goods
release: "264"
---
# Debug an Issue

You can debug an issue by using the simulator app in VS Code based Modeler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in Professional, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73906e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73906e39 ">To debug an issue:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73906e39 ">Customizer, Admin</td>
          </tr>
        </tbody>
      </table>

Before you debug an issue using the Modeler simulator app, ensure that the simulator is configured for debugging.

1. Run this command in your Modeler workspace to start the local server for your simulator: `sf modeler workspace server start`
2. To view the simulator app in online mode, open the URL [http://localhost:3000/framework/index.html?desktop](http://localhost:3000/framework/index.html?desktop) in a Google Chrome browser in incognito mode.
3. At the login prompt, enter sales rep credentials. This will start the synchronization of data from Salesforce to Modeler.
4. Launch Developer Tools in the Chrome browser. Right-click anywhere in the browser and click **Inspect**. Alternatively, in your browser, click More Tools, and then select **Developer Tools**.
5. On the Source tab, select the thread as **Engine**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)
    
    Note You can ignore initial errors such as non-retrieval of the profile photo.
    
    The image shows the Engine thread on the console section of the Source tab.
    
    ![Engine Thread on Source Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_source_engine.png)
6. After the sync completes successfully,, open the Consumer Goods Offline mobile app on the simulator, and then go to the module or card where the issue exists.
7. To retrieve the process being run, the UI being used, and the objects that were loaded for the process, in the console section of the Sources tab, use the relevant JavaScript command.
8. Open the process file and identify the object with the issue.
9. To examine the identified object, from the Sources tab’s menu, select **Open File**, or press Command+P (macOS) or Control+P (Windows).
10. Enter the object name, and then select the function file with the issue.
    
    The JavaScript code of the function for the object appears.
11. Add breakpoints at the appropriate line numbers of the code.
12. Reload the app and reproduce the issue in Consumer Goods Offline mobile app with the help of the Modeler simulator.

The simulator stops the business flow at the breakpoints that you specified so that you can debug the issue.

Use the navigation buttons, such as play, step over, step in, or step out during the debugging. You can enter a validation command to the source object in the console wherever necessary.