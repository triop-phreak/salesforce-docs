---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f03e9de747f0adf2c78edeecb3ded14995b6330cebfb2b2f5deea5f8c5a1ff6e
title: Summarize Managed Care Program Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_summarize_managed_care_program_performances.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_summarize_managed_care_program_performances.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de92abe5b35aae922b7a3e7f0df4147ff28566972bfad7a06fd69583ab71574f
description: Create a summary of the rating and enrollee retention rate according to the managed care program type, such as Medicare Advantage.
products:
  - Net Zero
release: "264"
---
# Summarize Managed Care Program Performance

Create a summary of the rating and enrollee retention rate according to the managed care program type, such as Medicare Advantage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24310e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24310e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24310e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Managed Care Program Performances**.
2. Click **New**.
3. Select a disclosure reporting period.
4. If this summary is for a subsidiary company, select the subsidiary account.
    
    If you selected the subsidiary account and the disclosure reporting period isn’t associated with an affiliate account, Net Zero Cloud considers this record as subsidiary company data.
5. Select the type of program.
6. Enter the average rating for the program.
7. Enter the enrollee retention rate for the program.
8. Save your changes.

#### See Also

- [_Trailhead_: Health Cloud Care Programs](https://trailhead.salesforce.com/content/learn/modules/health-cloud-care-programs)