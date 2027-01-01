---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3cd790fadcc154edcb7b8ccb1dd04244b5121159f9068d3d9da2d9970b7692c
title: Modify Leads Attention Created Days
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_analytics_app_modify_leadsattentioncreateddays.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_analytics_app_modify_leadsattentioncreateddays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c8f2326e6ba904c3a17b5a48bb2804739320fb6072a4af512861ce7b3dc678e
description: Analytics for Automotive categorizes the leads as needing attention if they remain open for more than a specific number of days. By default, the value is 30 days from the lead creation date. You can modify the default value based on your business needs.
products:
  - Automotive
release: "264"
---
# Modify Leads Attention Created Days

Analytics for Automotive categorizes the leads as needing attention if they remain open for more than a specific number of days. By default, the value is 30 days from the lead creation date. You can modify the default value based on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where Automotive Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119680e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119680e66 ">To edit default values in Analytics for Automotive app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119680e66 ">CRM Analytics Plus Admin and Manufacturing Analytics Admin</td>

          </tr>
        </tbody>
      </table>

To modify the default value:

1. Open the **Leads Intelligence** or **Leads Intelligence - Embedded** dashboard.
2. Open the JSON editor (Use Cmd + E keys for Mac or Ctrl + E keys for Windows)
3. Search **Lead\_Attention\_1** in steps.
4. In the query object of the Lead\_Attention\_1 step definition, find the section that contains the text \[.."30 days ago"\]
5. Replace 30 with required number of days.
6. Search for **Detail\_Table\_1** step
7. In the query object of the Detail\_Table\_1 step definition, find the section that contains the text \[.."30 days ago"\]
8. Replace 30 with required number of days.
9. Click **Done**.
10. Click **Save**.