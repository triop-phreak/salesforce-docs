---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 060afce84b7486fe63e9fb34f1be05383249d4f56aecbb6818c6c96a5d5c8400
title: Configure Modeler for Debugging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_debug_prepare_simulator_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_debug_prepare_simulator_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb031a049cd32724243b448fa7418527a486f62c2881cf6ea2e13cb527272a55
description: Prepare Modeler for debugging.
products:
  - Consumer Goods
release: "264"
---
# Configure Modeler for Debugging

Prepare Modeler for debugging.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in Professional, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54842e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54842e54 ">To configure Modeler:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54842e54 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

1. If you are logging into a new org, perform these steps:
    1. To clean your workspace, run: `sf modeler workspace cleanup`
    2. To build your workspace, run: `sf modeler workspace build`
2. Start the local server in your Modeler workspace to open the simulator app. Run: `sf modeler workspace server start`
    
    A log message appears indicating that the backend server has started. The log message also includes the URL using the port configured in your workspace.
    
    This is the URL generated using the default port [http://localhost:3000/framework/index.html?desktop](http://localhost:3000/framework/index.html?desktop).
3. To view the simulated UI in online mode, open the default URL or the URL returned in the log message in a Google Chrome browser in incognito mode.
4. At login prompt, enter sales rep credentials and complete the synchronization of data to Modeler.
    
    The image shows the sync screen of the Modeler app.
    
    ![Sync Screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_syncscreen.png)
5. Launch developer tools in the Chrome browser. Right-click in the browser and click **Inspect**. Alternatively, in your browser, click More Tools, and then select **Developer Tools**.
6. To remove org or user data, clear your local storage. The image shows how to clear local storage from the Application tab in the Chrome DevTools.
    
    ![Clear Local Storage](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_clear_storage.png)
7. On the Network tab, click **Preserve Log**.
8. To enable the log settings:
    1. Click or tap thrice on the sync or app UI area on the browser. A debug window appears.
        
        If you aren’t able to view the sync screen, press the triple tab on the current screen.
        
        A debug window appears.
    2. In the **Log Settings** tab, turn on the **Enable Logs / App Logs** and the **Logs to Console** settings.
        
        The image shows the Log Settings page with the enabled settings on the debug window.
        
        ![Log Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_logsettings.png)
    3. Click **Back**.
        
        After the sync is complete, the landing page of the offline mobile app appears. If the sync is still in progress, you’re shown the sync screen.