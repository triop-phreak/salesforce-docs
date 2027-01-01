---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c0c34afb6c00c6bc17dd9c232b9dc7d0b4b6e678736aad616e87f7162570123
title: Update Warranty Claims Lightning App Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warrantyclaims_lightning_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warrantyclaims_lightning_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36b44a6cc0c25047a87d76e01d382f1ab62522f026188b639c1e88cca07a4ca0
description: When you add the Warranty Claim Omniscript to the Asset Service Console Lightning page, your users can easily use the Warranty Claims prebuilt app.
products:
  - Manufacturing
release: "264"
---
# Update Warranty Claims Lightning App Page

When you add the Warranty Claim Omniscript to the Asset Service Console Lightning page, your users can easily use the Warranty Claims prebuilt app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91122e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91122e63 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91122e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Click **Edit** next to the Warranty Claim Lightning page.
3. Drag the Omniscript component onto the canvas.
4. In the Properties panel, specify these details.
    
    - Type: team
    - SubType: WarrantyClaim
    - Theme: Lightning
    - Display: Display Omniscript on page
    - Button Variant: N/A
    - Language: English
    - Language Direction: Left to Right
5. Save your changes.
6. Activate the page.