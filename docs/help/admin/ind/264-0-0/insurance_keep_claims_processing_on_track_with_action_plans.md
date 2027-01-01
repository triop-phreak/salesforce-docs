---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f954472e2847074dea34802214c89852d86a9b469be0a6899032890250ccb901
title: Keep Claims Processing on Track with Action Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_keep_claims_processing_on_track_with_action_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_keep_claims_processing_on_track_with_action_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5fa1995e3570f59496b2b122a0ea2b68508f024bff29ae120d04d5042ff4d61
description: "Assign tasks and set completion dates to keep your staff focused and your performance goals on target. Action plans associated with a claim assign tasks and deadlines to claim team members based on their role: claim administrator, special investigator, or whoever is the best fit for the task."
products:
  - Insurance
release: "264"
---
# Keep Claims Processing on Track with Action Plans

Assign tasks and set completion dates to keep your staff focused and your performance goals on target. Action plans associated with a claim assign tasks and deadlines to claim team members based on their role: claim administrator, special investigator, or whoever is the best fit for the task.

1. Prepare your org for Action Plans.
    
    - Make sure users have the Action Plans license.
    - Add Action Plans to the Related List on the Claim page layout.
2. In Object Manager, for the Claim Team Member object, add picklist values to the Role field.
    
    ![Claim Owner, Claim Administrator, and other Claim Team Member Role picklist values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claimteammember_rolepicklist.png)
3. Create a Claim Team Member record for each member of your team, and assign each team member the correct roles.
4. Create action plan templates and action plans for claims. For example, create action plans that list the tasks the Claim Owner and Claim Supervisor must complete for a claim.
5. Add action plans to claims.
    
    Build a flow that retrieves claim `OwnerId` and claim coverage `OwnerId`, and adds these values to `ClaimTeamMember` records. With these identifying values in the `ClaimTeamMember` records, action plans can get attached to particular claims.
    
    You can also add an action plan directly to a claim. On the claim record's related list, in the Action Plans section, click **New Plan**.