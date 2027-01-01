---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aeca2d43ecbcfc1b112587e5106d9f9f12be9da8a2fe07999f27038b71c0df7
title: Create Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_setup_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_setup_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfa78857bc3618e5cfb8831ac09d53fab04a27588fcd8bfd1583ff431470c0f8
description: Create reports to see the output of the accrual engine.
products:
  - Consumer Goods
release: "264"
---
# Create Reports

Create reports to see the output of the accrual engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion Management, CRM Analytics, and Data Cloud are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47671e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47671e66 ">To Access Data Cloud and CRM Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47671e66 ">
              <p>Data Cloud Architect</p>
              <p>CRM Analytics Platform Admin</p>
              <p style="margin-bottom:0;">CRM Analytics Plus Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47671e66 ">To configure apps and assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47671e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create**, and then click **Dashboard**.
3. Select **Blank Dashboard**.
4. Drag **Charts** on to the canvas, and click **Create Query**.
5. Click **Salesforce Data Cloud**, and then click **Data Lake Objects**.
6. Select **accrualoutput**.
7. Select measure as **Sum of Value**.
8. For Bars, select the fields you want to segregate your data from.
    
    For example, you can select Account and Products.
9. Click **Done**.
10. Drag the new lens on to the canvas, and save your canvas.