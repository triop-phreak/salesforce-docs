---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07f29464c8b1b11187480d21c66c15d8f82eeba6181ce03d9bfdbb15b65237aa
title: Opt Out of Approval Request Posts from Classic Approval Processes in Chatter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/collab_approval_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.collab_approval_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c8d2e5ba1e930eeb686af7e7c6ea98e32fcd015fdf6fb5d02099aa2e0c105a4
description: By default, after your org enables Approvals in Chatter, you’re notified about approval requests by email and a Chatter post. To stop seeing the Chatter posts, opt out. If you do opt out, the posts don’t appear in your feed but they do appear in the associated record’s feed.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Opt Out of Approval Request Posts from Classic Approval Processes in Chatter

By default, after your org enables Approvals in Chatter, you’re notified about approval requests by email and a Chatter post. To stop seeing the Chatter posts, opt out. If you do opt out, the posts don’t appear in your feed but they do appear in the associated record’s feed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182915e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182915e86 ">To view an approval request post for a record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182915e86 ">Read on the record</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

1. In the page banner, click your profile avatar, and select **My Settings** (Salesforce Classic) or **Settings** (Lightning Experience).
2. Enter My Feeds in the Quick Find box, then select **My Feeds**.
3. Deselect **Receive approval requests as posts.**
    
    You see this setting only when approvals are enabled in your org.
4. Save your changes.

#### See Also

- [Classic Approval Processes User Preferences](https://help.salesforce.com/s/articleView?id=platform.approvals_change_approval_user_pref.htm&release=264.0.0&type=5 "Identify a delegated approver and control whether you receive approval request emails.")
- [Personalize Your Salesforce Experience](https://help.salesforce.com/s/articleView?id=xcloud.user_overview.htm&language=en_US)