---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ede6c184537d13ecd91545937076b73bf85e2c94b471201207d36486a28e8d31
title: Complete Remediation Tasks for a Compliance Issue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmpl_remediate_issue_execute.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_remediate_issue_execute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11a52a4b8b7db752eba18fc1ab7c86e43a4b0ab47b34b1bfb8384c95afbf1aa0
description: Execute the action plan associated with a compliance issue by completing each remediation task and uploading supporting files. As the resolver, you're responsible for working through each task on the action plan and providing evidence that the compliance gap has been addressed. Once all tasks are complete, move the issue to Review status so the issue owner can validate your work.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Complete Remediation Tasks for a Compliance Issue

Execute the action plan associated with a compliance issue by completing each remediation task and uploading supporting files. As the resolver, you're responsible for working through each task on the action plan and providing evidence that the compliance gap has been addressed. Once all tasks are complete, move the issue to Review status so the issue owner can validate your work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d57684e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57684e74 ">To access Compliance Issue action plan tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57684e74 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note This task assumes the Compliance Issue already has an Action Plan attached. To create an Action Plan, see [Create an Action Plan for a Compliance Issue for IT Compliance](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_remediate_issue.htm&release=264.0.0&type=5 "When a compliance issue is logged and mapped to its source such as a failed control, an open risk, a policy, or an audit, create an Action Plan using a template, and associate it with an issue to organize the remediation work into assignable tasks.").

1. From the App Launcher, find and select **IT Compliance**.
2. Select **Compliance Issues** from the navigation menu.
3. Open the Compliance Issue record you are assigned to resolve.
4. Click **Mark Issue Status as Complete** to move the issue to **Remediation in Progress**.
5. Click the **Tasks** tab, and open a task from the **Action Plans** related list.
6. If the task requires evidence, upload your supporting evidence, such as audit logs, system reports, or policy documents, from the **Files** related list on the task record.
7. Click **Mark Complete** on the task.
8. Repeat the previous two steps for each remaining task on the action plan.
9. Return to the Compliance Issue and click **Mark Issue Status as Complete** to move the issue to **Review**.
    
    The issue is now ready for the issue owner to validate your work.

The issue owner will review your completed tasks and evidence. If everything meets compliance requirements, they'll close the issue. If additional work is needed, they'll move the issue back to Remediation in Progress. See [Review and Close a Compliance Issue](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_close_issue.htm&release=264.0.0&type=5 "As an issue owner, you're responsible for confirming that the resolver's work meets compliance requirements. Review the completed tasks and evidence, then either close the issue or move it again to the open state for additional work.") for the validation workflow.