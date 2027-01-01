---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d16546013a0803ad72ae67e5151acb1859485a164f6a153c772d7eb949d8f15
title: Test the Maps App Launch Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/test_the_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.test_the_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dda432d3748bc57eb9ad4b2fffaf1704918d825a3d9c9039ee6f6968f04eb814
description: Test the button to open third-party apps on a mobile device. Check if Google Maps opens and shows the navigation to the customer’s location when you click the button in Consumer Goods Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Test the Maps App Launch Button

Test the button to open third-party apps on a mobile device. Check if Google Maps opens and shows the navigation to the customer’s location when you click the button in Consumer Goods Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55726e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55726e63 ">To test the maps app launch button:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55726e63 ">CG Cloud Developer, Admin</td>

          </tr>
        </tbody>
      </table>

1. In your Modeler workspace, create a deployment package. Run `sf mdl package`.
2. Upload the deployment package in a Salesforce org and create an assignment.
3. Restart the Consumer Goods offline mobile app.
4. Open a display record and tap ![launch](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/navigate_to.png).![The display record screen showing the new button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/test_result_button.png)
    
    Google Maps opens and shows the navigation to the customer’s location.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note You can’t test the launch of third-party apps in the simulator mode.