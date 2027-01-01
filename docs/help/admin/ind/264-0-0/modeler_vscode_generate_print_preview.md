---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ca026635fc689a6fffcd3d22c271dcc1da3ea6323b4db8731b1fde5b410e707
title: Generate a Print Preview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_generate_print_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_generate_print_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5015e51a5523dfc9e22c9aa584bba12f3d9c2cb625a0162cf17cc3ab75e8d78d
description: Review how your report appears when printed as a PDF document.
products:
  - Consumer Goods
release: "264"
---
# Generate a Print Preview

Review how your report appears when printed as a PDF document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68612e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68612e60 ">To create a generate preview</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68612e60 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- The current folder is a valid workspace.
- A successful build was run.
- The Modeler server started successfully.

For example, to see how the PDF print of an order report would appear, perform the following steps to generate a preview of data to be printed.

1. At the command prompt or in a Terminal window, change the directory to your workspace.
2. Build the workspace. Run: `sf modeler workspace build`.
3. Start the server. Run: `sf modeler workspace server start`.
4. Open the URL [http://localhost:3000/framework/index.html?desktop](http://localhost:3000/framework/index.html?desktop) in a Google Chrome browser in incognito mode to view the Consumer Goods Cloud offline mobile app in a simulator app UI when generating the print preview for the first time. The system performs the initial data synchronization before rendering the simulated UI.
    
    For subsequent tests, use the URL [http://localhost:3000/framework/index.html?desktop&forceOffline](http://localhost:3000/framework/index.html?desktop&forceOffline) in Google Chrome in incognito mode if the customizations in a PrintLayout contract requires you to generate the print preview multiple times until you get the expected output.
5. In the simulated app, go to **Order** | **Order Overview**, and open an order.
6. To open the menu, click ![Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_menu_icon.png), and then click ![Header icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_header_icon.png).
7. Click **Preview**.
    
    The PDF preview of the Order Confirmation report appears.

- **[Usecase: Modify an Order Report and Generate PDF Preview](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_generate_print_usecase.htm&release=264.0.0&type=5)**  
    Modify the alignment settings in the order report to center align the cell data under the Qty, Unit Price, amount, and Total columns, and verify the changes in the PDF preview.