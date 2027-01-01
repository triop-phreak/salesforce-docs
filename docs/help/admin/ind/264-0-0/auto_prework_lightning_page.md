---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c40b6b787efe1181d8dba017c8415245426dbac5802aacede0acf760029506e8
title: Create a Lightning Page for the Prework Estimation App in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_prework_lightning_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_prework_lightning_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f79b3ca1be2a0eab3030d2f0a454ec4bd64889ff0ddc4be56a592063e00f7b4
description: Create a Lightning page for the prework estimation mobile app that allows service technicians in the field to create orders and share a PDF with customers or dealers.
products:
  - Automotive
release: "264"
---
# Create a Lightning Page for the Prework Estimation App in Automotive Cloud

Create a Lightning page for the prework estimation mobile app that allows service technicians in the field to create orders and share a PDF with customers or dealers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55291e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55291e66 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55291e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter User Interface, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **App Page** and click **Next**.
4. Enter Pre-Work Estimation in the Label field, and then click **Next**.
5. Select **One Region** and click **Finish**.
6. Drag the Omniscript component on to the canvas.
7. In the component’s properties panel, provide the following details:
    1. Type: **team**
    2. Subtype: **createOrder**
    3. Theme: **Newport**
    4. Display: **Display OmniScript on page**
    5. Language: **English**
    6. Language Direction: **Left to Right**
8. Drag the Omniscript component on to the canvas.
9. In the component’s properties panel, provide the following details:
    1. Type: **docGeneration**
    2. Subtype: **PreWorkEstimation**
    3. Theme: **Newport**
    4. Display: **Display OmniScript on page**
    5. Language: **English**
    6. Language Direction: **Left to Right**
10. Click **Save** then **Activate**.
11. In Page Settings, choose an icon for your page.
12. In Lightning Experience, add your page to Lightning Experience apps.
    
    For example, select **Automotive** from the list of available apps, and click **Add page to app**.
13. In Mobile Navigation, add your page to the mobile navigation menu. Use the arrows to move the page up or down.
14. Click **Save**.