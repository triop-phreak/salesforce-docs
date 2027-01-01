---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84023a7277df9a039338eeaabb76a0b2c76c0039bdc6ae681fb39669d18aff71
title: Choose How Sales Agreements Are Approved
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_admin_approvalprocess_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_admin_approvalprocess_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 625a1ccc5ed7e43c98c83916beea211f0de89c2233d89e1655c7a5bdf3d3a584
description: Key account managers can self-approve sales agreements, submit sales agreements to be approved through an approval process, or both. To prevent key account managers from self-approving sales agreements, enable Approval Process in the Sales Agreement settings in Setup.
products:
  - Manufacturing
release: "264"
---
# Choose How Sales Agreements Are Approved

Key account managers can self-approve sales agreements, submit sales agreements to be approved through an approval process, or both. To prevent key account managers from self-approving sales agreements, enable Approval Process in the Sales Agreement settings in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32690e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32690e72 ">To configure approvals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32690e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Sales agreements can be approved in two ways.

- Self-approval: Key account managers can approve a sales agreement by themselves by changing the status of the sales agreement to Approved.
- Approval Process: If your org has an approval process for sales agreements, key account managers can use the process to get sales agreements approved. See [Approval Processes](https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&type=5&language=en_US).

To restrict the self-approval of sales agreements, enable Approval Process in Setup. Then, key account managers are required to submit sales agreements for approval through the approval process.

1. In Setup, in the Quick Find box, enter Sales Agreements, and then select **Sales Agreements**.
2. In the Approval Process section, do one of these:
    - To allow approvals only through a predefined process and restrict self-approvals, turn on Approval Process.
    - To allow approvals through the predefined process and self-approvals, turn off Approval Process.

If you set up an approval process for sales agreements, ensure that you add the Submit for Approval quick action to the Sales Agreement page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note At least one product must be associated with a sales agreement for the sales agreement to be eligible for approval.

#### See Also

- [Set Up an Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_getting_started.htm&type=5&language=en_US)
- [Customize Page Layouts for Sales Agreement Foundations](https://help.salesforce.com/s/articleView?id=ind.sa_admin_pagelay_task.htm&release=264.0.0&type=5 "Give users the visibility into key information about sales agreements and help them submit sales agreements for approval by customizing the Sales Agreement and Sales Agreement Product record pages. A page layout controls the placement and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on an object record page. The page layout also determines which fields are visible, read only, and required.")
- [Define the Stages in the Sales Agreement Lifecycle](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_status.htm&release=264.0.0&type=5 "The Status and Status Code fields on a sales agreement record determine the stages of the sales agreement. The predefined status code values help you maintain a consistent classification to manage the standard lifecycle of sales agreements. Add stages to the lifecycle by creating statuses and mapping the new statuses to the predefined status codes. To customize the sales agreement lifecycle further, rename, reorder, and delete statuses.")
- [Manage the Lifecycle of a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_lifecycle.htm&release=264.0.0&type=5 "Track the planned and actual values of agreement terms across the lifecycle of sales agreements—from inception to renewal.")