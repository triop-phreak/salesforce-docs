---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e95e59f91b634a0055f2d9bba94a2bb83a5d2ec7aa07fc87a26c03d5d9f0a606
title: Create and Work with Account Manager Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/user_account_manager_targets_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fda2e9b59c70e89e91ce06f0ce87989e3dfbe543792710bed87d7df7db9dabe2
description: Create targets for a fiscal year with currency or non-currency measure types. Assign specific percentages of the targets to your immediate team members. Distribute targets by product and account, and by time period. Update the target value anytime and propagate these updates to that target’s assignment values, if necessary. Manage an invalid assignment by reassigning it to another team member, changing the owner, moving it to the parent target, or deleting it.
products:
  - Manufacturing
release: "264"
---
# Create and Work with Account Manager Targets

Create targets for a fiscal year with currency or non-currency measure types. Assign specific percentages of the targets to your immediate team members. Distribute targets by product and account, and by time period. Update the target value anytime and propagate these updates to that target’s assignment values, if necessary. Manage an invalid assignment by reassigning it to another team member, changing the owner, moving it to the parent target, or deleting it.

- **[Create an Account Manager Target](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_create.htm&release=264.0.0&type=5)**  
    Create an account manager target to help your organization achieve business demands. Account manager targets can be used to manage the sales targets for your organization. You can create targets for yourself or assign targets to your team members.
- **[Assign an Account Manager Target](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_assign.htm&release=264.0.0&type=5)**  
    You can assign an account manager target to your immediate team members. Your team members are derived based on the hierarchy type selected by your admin. If Manager Hierarchy is selected, your direct reports are identified by the Manager field on their individual User records.
- **[Distribute Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_distribute.htm&release=264.0.0&type=5)**  
    You can distribute target assignments by accounts and products. You can also distribute an overall target by time period, or a target assignment for a product or an account by time period.
- **[Propagate Account Manager Target Changes to Assignments](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_propagate_changes_to_assignments.htm&release=264.0.0&type=5)**  
    When you change the value of an account manager target, the assignment values aren’t automatically updated to reflect these changes. You must propagate the target values manually.
- **[View the Desired Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.mfg_amt_view_targets.htm&release=264.0.0&type=5)**  
    Track account manager targets that you assign and the targets assigned to you by using predefined list views. View the targets distributed for an account in the account’s record page.
- **[Manage Invalid Account Manager Target Assignments](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_invalid_assignment_actions.htm&release=264.0.0&type=5)**  
    Targets can become invalid for various reasons including a team member leaving the organization, updates to the Manager field on a team member's user record (when using Manager Hierarchy), and a new team member with existing targets. Changes in the configuration of the team member hierarchy can also invalidate target assignments. Manage an invalid assignment by reassigning it to another member, moving it to the parent target, changing the assignment’s owner, or deleting it.
- **[Change an Account Manager Target’s Owner](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_target_change_ownership.htm&release=264.0.0&type=5)**  
    You can change the owner of an account manager target. If a user other than the record creator needs to modify the Target Value, you must first change the record's owner to that user.
- **[Clone an Account Manager Target](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_clone.htm&release=264.0.0&type=5)**  
    You can clone account manager targets. When you clone an account manager target, the target assignments aren’t cloned for the new account manager target. You must assign and distribute the targets.
- **[Delete an Account Manager Target](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_delete.htm&release=264.0.0&type=5)**  
    You can delete account manager targets. When you delete an account manager target, all the associated child targets, that is, all the targets that are created as part of that target’s assignments or subsequent assignments, are deleted.