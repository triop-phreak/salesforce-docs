---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8536b705c7c50dcd97171be3e6c429d9b6fcd37e680e01f5ed70c93166a7fa88
title: Classic Approval Processes User Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_change_approval_user_pref.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_change_approval_user_pref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3343c4827c15eca8f7142efd6a626f99fa966aba293162b4e1d93de8741b74fb
description: Identify a delegated approver and control whether you receive approval request emails.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Classic Approval Processes User Preferences

Identify a delegated approver and control whether you receive approval request emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_change_approval_user_pref__d3809e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

From your personal settings, enter Approver Settings in the Quick Find box, then select **Approver Settings**. No results? Enter Personal Information in the Quick Find box, then select **Personal Information**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144508e111">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144508e114">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d144508e111 ">
              <samp class="parmname">Delegated Approver</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144508e114 ">
              <p>Your alternate approver. If populated, this user receives the same approval
                requests as you do. Delegated approvers can't reassign approval requests; they can
                only approve or reject approval requests.
              </p>
              <p style="margin-bottom:0;"><span>Internal Salesforce users are
                  listed by and can be added using the Delegated Approver lookup field. Use Data Loader and
                  a comma-delineated (CSV) file to add users with communities licenses as Delegated
                  Approvers. The CSV uses the <samp class="parmname">CommunityUserId</samp> rather than the
                  <samp class="parmname">UserId</samp> for <samp class="parmname">DelegatedApproverId</samp>. Communities
                  licenses are used with Experience Cloud sites and legacy portals.</span></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d144508e111 ">
              <samp class="parmname">Manager</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144508e114 ">Depending on how your admin sets up classic approval processes, requests for
              approval can automatically be routed to your manager. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d144508e111 ">
              <samp class="parmname">Receive Approval Request Emails</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d144508e114 ">
              <p>
                <span id="approvals_change_approval_user_pref__approvals_email_pref_desc"><a name="approvals_change_approval_user_pref__approvals_email_pref_desc"><!-- --></a>Controls whether you receive approval
                  request notifications by email, in the Salesforce mobile app, or in Lightning
                  Experience.</span>
              </p>
              <p style="margin-bottom:0;">If you select <strong class="uicontrol">Never</strong>, you don’t receive approval request
                notifications. However, you still receive approval request emails from a queue,
                depending on how your admin configured the queue email.</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Opt Out of Approval Request Posts from Classic Approval Processes in Chatter](https://help.salesforce.com/s/articleView?id=platform.collab_approval_requests.htm&release=264.0.0&type=5)**  
    By default, after your org enables Approvals in Chatter, you’re notified about approval requests by email and a Chatter post. To stop seeing the Chatter posts, opt out. If you do opt out, the posts don’t appear in your feed but they do appear in the associated record’s feed.
- **[What Happens When You Opt Out of Chatter Approval Requests from Classic Approval Processes?](https://help.salesforce.com/s/articleView?id=platform.collab_approval_requests_optedout.htm&release=264.0.0&type=5)**  
    By default, when your org has Approvals in Chatter enabled, you receive approval request notifications by email and Chatter. Here’s what happens when you opt out of the Chatter posts.

#### See Also

- [Approval Requests from Classic Approval Processes for Users](https://help.salesforce.com/s/articleView?id=platform.approvals_users.htm&release=264.0.0&type=5 "Your admin can set up classic approval processes that let you and other users submit records for approval, which results in approval requests.")
- [Personalize Your Salesforce Experience](https://help.salesforce.com/s/articleView?id=xcloud.user_overview.htm&language=en_US)