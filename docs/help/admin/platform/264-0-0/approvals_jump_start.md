---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97be8085c00d6e06fd03479fcdd83e57c7530a25d78b8400ec9703dcbab6b0db
title: Create a Classic Approval Process with the Jump Start Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_jump_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_jump_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b8df050cdb9f2aac0ceca8067e4530db441cbd5e7193ca99e556177f19e29e6
description: For classic approval processes that use a single step, use the jump start wizard. This wizard chooses some default options for you.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Classic Approval Process with the Jump Start Wizard

For classic approval processes that use a single step, use the jump start wizard. This wizard chooses some default options for you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_jump_start__d5143e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d273168e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d273168e75 ">To create approval processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d273168e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

1. From Setup, enter Approval Processes in the Quick Find box, then select **Approval Processes**.
2. Select an object.
3. Select **Create New Approval Process** | **Use Jump Start Wizard**.
4. Configure the approval process by following the wizard.
    
    1. [Default Selections for the Classic Approval Process Jump Start Wizard](https://help.salesforce.com/s/articleView?id=platform.approvals_jump_start_defaults.htm&release=264.0.0&type=5 "To make it easier for you to get started with a simple classic approval process, the jump start wizard automatically chooses some default options for you.")
    2. [Choose Request Notification Templates for a Classic Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_create_templates.htm&release=264.0.0&type=5 "When a classic approval process assigns an approval request to a user, Salesforce sends the user an approval request email. If Approvals in Chatter is enabled, Salesforce also posts the approval request to Chatter. Choose templates for each of these notifications.")
    3. [Design the Approval Request Page for Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.approvals_create_approvalpagefields.htm&release=264.0.0&type=5 "The approval page is where an approver responds to an approval request from a classic approval process. Customize which fields appear on that page and in which order. This page is used only for this classic approval process.")
    4. [Control Which Records Apply to a Classic Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_create_entrycriteria.htm&release=264.0.0&type=5 "Narrow down the list of records that can be part of the classic approval process by specifying criteria. You can either use filters or write a formula.")
    5. [Identify Assigned Approvers for an Approval Step in a Classic Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_step_approver.htm&release=264.0.0&type=5 "Specify who to send an approval request for this step to.")

#### See Also

- [Create a Draft Autolaunched Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_draft_an_approval_orchestration.htm&release=264.0.0&type=5 "Use a wizard to create a draft autolaunched flow approval process from the Approvals app. Your draft flow can contain up to 3 stages,")
- [Considerations for Configuring Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.approvals_considerations_configure.htm&release=264.0.0&type=5 "When creating or editing a classic approval process, keep in mind how approvals are compatible with other features. Before you start, draw out the steps of your classic approval process.")
- [Considerations for Setting Approvers in Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.approvals_considerations_approver.htm&release=264.0.0&type=5 "When you specify approvers for a given approval step—or for the only step if you’re using the jump start wizard—keep these considerations in mind.")
- [Set Up a Classic Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_getting_started.htm&release=264.0.0&type=5 "If classic Approval Processes is the right automation tool for your business process, follow these high-level steps to create one for your org.")
- [Choose the Right Wizard to Create a Classic Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_choosing_a_wizard.htm&release=264.0.0&type=5 "Before you create a classic approval process, determine which wizard is best for your needs.")