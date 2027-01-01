---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11eed9ab5a87f1b04d10e9955fc7290dd7b63e6117b6810a9c41f8174b722c4b
title: Summarize Employment Compensation Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_summarize_employment_compensation_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_summarize_employment_compensation_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 051d5c7d0544f902999d515259012df2384768d9d6eb1eae5bb19af4aad1a9dc
description: Create a summary by region of the average hourly wage and percentage of facility-based employees earning minimum wage.
products:
  - Net Zero
release: "264"
---
# Summarize Employment Compensation Information

Create a summary by region of the average hourly wage and percentage of facility-based employees earning minimum wage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18107e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18107e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18107e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p>Net Zero Cloud Admin</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero
                Cloud Light</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Employment Compensation Summaries**.
2. Click **New**.
3. Select a disclosure reporting period.
4. If this summary is for a subsidiary company, select the subsidiary account.
    
    If you selected the subsidiary account and the disclosure reporting period isn’t associated with an affiliate account, Net Zero Cloud considers this record as subsidiary company data.
5. Enter the training and development details for facility type, region, average hourly wage, minimum wage employee percent.
6. Save your changes.