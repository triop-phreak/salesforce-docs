---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbd828d4174f9de38175fab0247fd6a2c914aebca52194c04234b719d680ba37
title: Add or Update Campaign Members with the Data Import Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaign_update_wizard.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaign_update_wizard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e27710f1eb3248398eeddcc2d4013b4fb00f280d172eef4b8f69866a360f5fd0
description: To add or update many campaign members at one time, open the Data Import Wizard from the campaign detail page.
products:
  - Sales Cloud
release: "264"
---
# Add or Update Campaign Members with the Data Import Wizard

To add or update many campaign members at one time, open the Data Import Wizard from the campaign detail page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80355e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80355e75 ">To add or update campaign members via the Data Import Wizard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80355e75 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in your user
                information</p>
              <p>AND</p>
              <p>Read on contacts OR Import Leads</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit on
                campaigns</p>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_tip.png)

Tip To obtain Salesforce IDs or other values from your org, run a report and then export the report data.

Before you begin, make sure that your import file is in CSV format and contains values for these fields. To import multiple contacts or leads to a single campaign, include a separate row for each in the CSV.

- Salesforce ID of the contact or lead. For person accounts, use the contact ID associated with the person account as the Salesforce ID.
- Status of the campaign member. If you leave the campaign member status blank, the status is automatically set to Sent.
- Campaign ID (if you’re on a non-campaign page and want to import records)
- Campaign member currency, if the org uses multiple currencies.

1. From the campaign detail page:
    
    - To update campaign members, select **Manage Members** | **Update Members - Import File**.
    - To update campaign members, select **Campaign Members**, then select **Update existing records**.
    
    The Data Import Wizard appears. You can also access the Data Import Wizard from Salesforce Setup.
2. Select the CSV file that contains your import data, and click **Next**.
3. Map column headers from your CSV file to the Salesforce ID of the campaign member, the status of the campaign member, and the campaign ID.
4. Click **Next**.
5. Review the import settings, and then click **Start Import**.

When we finish importing your data, we notify you by email. Review the results and resolve any errors that occurred.