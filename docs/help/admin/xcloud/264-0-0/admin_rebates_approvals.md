---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c10cd5c25ae25aaffe614f0e4c1d0c7499dce69f0887a71c094d53cd3b221b7
title: Approvals for Rebate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8290e8dab391b34f47a0fccb584ea45a40bf3a13e79e56455688bc3c1c677e8c
description: Use Approval Process to automate the process of approving rebate payout amounts for program members. An approval process automates how records are approved in Salesforce.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Approvals for Rebate Management

Use Approval Process to automate the process of approving rebate payout amounts for program members. An approval process automates how records are approved in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13735e64">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13735e64 ">To set up approvals:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13735e64 ">System Administrator</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13735e64 ">To set up Rebate Management:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13735e64 ">Rebate Management Admin permission set</td>

        </tr>
      </tbody>
    </table>

You can set up an approval process for these use cases.

 
| Use Case | Object |
| --- | --- |
| To enroll members in a rebate program | Rebate Program Member |
| To activate a rebate program | Rebate Program |
| To approve member payout amounts | Rebate Program Member Payout |
| To adjust rebate payout amounts | Rebate Payout Adjustment |

With approval processes, you can ensure that supervisors and executives have tighter control over rebate processes because the financial implications are significant.

#### See Also

- [Prepare to Create an Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&type=5&language=en_US)