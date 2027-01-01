---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23aa670be2cb87d6d7ae5190a54bdf8fff1d5f13ac5024d7b4950047c5c58236
title: Create a Chatter Post Template for Classic Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_post_templates_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_post_templates_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04ff61291810e489853966f0bd154829b980bb7b4bb60014186c7d49d2f4d683
description: Identify which fields to display in an approval request post.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Chatter Post Template for Classic Approval Processes

Identify which fields to display in an approval request post.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_post_templates_create__d5127e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d271793e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d271793e73 ">To create approval request post templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d271793e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

1. From Setup, enter Post Templates in the Quick Find box, then select **Post Templates**.
2. Click **New Template**.
3. Select the object for your template.
4. Click **Next**.
5. Give the template a name and description.
6. If you want this template to be the default for the associated object, select **Default**.
7. Add up to four fields to display on the approval request post.
    
    We recommend putting any text-heavy fields—such as Comments or Description—at the bottom.
8. Save your changes.

#### See Also

- [Choose Request Notification Templates for a Classic Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_create_templates.htm&release=264.0.0&type=5 "When a classic approval process assigns an approval request to a user, Salesforce sends the user an approval request email. If Approvals in Chatter is enabled, Salesforce also posts the approval request to Chatter. Choose templates for each of these notifications.")
- [Considerations for Chatter Post Templates for Approval Requests from Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.approvals_post_templates_considerations.htm&release=264.0.0&type=5 "Keep these limitations and dependencies in mind when working with post templates.")