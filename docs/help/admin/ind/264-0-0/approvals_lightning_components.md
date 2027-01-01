---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fda51e947d40976b2bde5b538592c613d89658d2d503d628fee4bcbff0ef327f
title: Configure Lightning Components for Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_lightning_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_lightning_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bd4e706542b5547e8f3bc462cd032ae75fbfdb11a3ee46c1cc3d54fb58f7c2f
description: Add Lightning components to pages to enable users to track progress, preview an approval chain, and review outstanding approvals.
products:
  - Revenue Cloud
release: "264"
---
# Configure Lightning Components for Approvals

Add Lightning components to pages to enable users to track progress, preview an approval chain, and review outstanding approvals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d239071e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239071e74 ">To customize approval pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239071e74 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

  
| Lightning COMPONENT | DESCRIPTION | SUPPORTED PAGES |
| --- | --- | --- |
| Approval Trace | Shows the approval work items associated with a record. | Any record page associated with an approval workflow. |
| Orchestration Work Guide | Shows pending approval work items to assigned users. | Any record page associated with an approval workflow. |
| Approval Workflow | Provides a preview of the approval process, including conditions, chain names, and assignees triggered when a record is submitted. This component is available only with Advanced Approvals. | Any record page associated with an approval workflow. |
| Chatter | Shows the activity feed for a record. | All approval and related record pages. |

1. From Setup, in the Quick Find box, find and select **Lightning App Builder**.
2. On the record page that you want to add the component, click **Edit**.
3. Drag the component to the canvas.
4. To edit the component properties, click it.
    
    For components such as Approval Workflow, enter the API name of the autolaunched flow that triggers your approval process.
5. Save your changes.