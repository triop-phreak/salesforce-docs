---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98b7183da9492505a8cf836a7c83d51ceb4c5144157346a9b25095de4b0590a0
title: Set Up Statement Approval Routes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statements_approvals_routes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statements_approvals_routes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78ac712a3fb2b7ac42f3317b86fe30e74bc948a692d4e373ccca4f822548ba0d
description: Approval routes determine who approves statements, the number of approvers, the order of approvers, approval reminders, and team lead routing. You can define multilevel approval routes with flexible approval structures for end-of-period statement approvals and document approvals. You can also set up an automatic approval process for a default approval route to reduce manual work and avoid delays.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up Statement Approval Routes

Approval routes determine who approves statements, the number of approvers, the order of approvers, approval reminders, and team lead routing. You can define multilevel approval routes with flexible approval structures for end-of-period statement approvals and document approvals. You can also set up an automatic approval process for a default approval route to reduce manual work and avoid delays.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83958e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83958e78 ">To create statement approval routes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83958e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Approval Routes: Manage</li>

                <li>Approval Settings: Manage</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Create any number of routes. After you set up an automatic approval process, approvals are sent only for statements that didn't have manual approvals. If all statements were sent manually before you set up automation, no statement approvals are sent automatically.

If the approver is a team lead and your team structures contain multiple levels within the hierarchy, you can specify which team lead performs the approval. Level 0 represents the direct team lead, and each subsequent number represents the next team lead in the chain.

1. Create approval routes.
    1. Navigate to Settings From the Admin menu select **Approval Routes**.
    2. Click **New Approved Route**.
    3. Enter a name for the route.
    4. Set up the first approver.
        
        You can search for users by name or filter the list of users by plan or team. Spiff hides archived plans by default. To approve a statement, the user you select must have one of these privileges. You can’t send statements to external users.
        
        - The Company Admin default role
        - The Finance default role
        - A custom role with Statement Approvals: View and Statements: View permissions
        - An active team lead assignment for the statement owner’s current team
    5. Set up the approval process. Specify whether approval reminders are sent, the number of approval reminders, the approval reminder cadence, and how to handle team lead routing, if turned on.
        
        The options that are available depend on the selected approver.
    6. Add approvers as needed.
    7. Save your changes.
2. Optionally, configure automatic sending of approvals.
    
    1. Navigate to Settings From the Admin menu select **Default Approvals**.
    2. Select the approval route for the automated process.
    3. Turn on **Send Approvals Automatically**.
    4. Select how many days after the end of a statement period you want to send the first approval request.
    5. Save your changes.
    
    Spiff sends approvals at 3:00 AM Mountain Time (GMT-7).

To edit routes, navigate to Settings From the Admin menu and select **Approval Routes**. You can also edit routes within the workflow of sending a document or a statement approval.

You can delete routes, but we recommend archiving routes instead. Deleting routes is permanent, but you can unarchive archived routes.

#### See Also

- [User Roles and Permissions in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&release=264.0.0&type=5 "Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.")
- [Team Management in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_teams_management.htm&release=264.0.0&type=5 "Teams are an important component of commission plans. Sometimes team members receive commissions based on the entire team's performance, and managers receive commissions based on a team's performance, or even multiple teams. You can assign members to a team for a limited period by defining the start and end dates for the assignment. Teams can also be assigned team leads who can view the team members’ statements. When creating a variable for multiple plans, you can use custom fields in numerous plans and customize the value uniquely for each team.")