---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a13b40afa18cfecf3afc5bf5228eb1a4300895e556ee7ce4fed33be3d4dca546
title: Set Up Advanced Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_set_up_advanced_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_set_up_advanced_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83a72830366e78775f973248d9bd2e8bda1acbc8527ea34d1c51e11cb16ea069
description: To use all Advanced Approvals features, you must first complete the recommended base configuration. The Approvals settings page is the central hub for managing your organization-wide settings. This setup is essential for your approval workflows to run effectively.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Advanced Approvals

To use all Advanced Approvals features, you must first complete the recommended base configuration. The Approvals settings page is the central hub for managing your organization-wide settings. This setup is essential for your approval workflows to run effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212099e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212099e71 ">To enable approval settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212099e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Approval Settings**.
2. To automate flows, turn on these settings.
    - **Use Flow Approval Process**
    - **Use Advanced Approvals**
3. To manage email notifications as an administrator, turn on these settings.
    - **Send Approval Work Item Assignment Emails to Approvers**
    - **Send Approval Submission Status Email Notifications to Submitters**
4. Optionally, you can send flow approval work items by turning on the **Send approval work item emails only to queue members** option. By default, the work items are sent to queued members or delegates.
5. To let reviewers delegate their approval responsibilities to another user, group, or queue, turn on **Use Advanced Approval Delegation**.
6. To use [generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&language=en_US) to respond to approvals, turn on **Use Dynamic Approval Notifications**.
7. To allow approvers review approval items by replying to an email, you’ll need to make edits in the Process Automation Settings page.
    
    1. From Setup, find and select **Process Automation Settings**.
    2. Select **Enable email approval response**.
    3. Save your changes.
    
    ![Process Automation Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_process_automation_settings.png)