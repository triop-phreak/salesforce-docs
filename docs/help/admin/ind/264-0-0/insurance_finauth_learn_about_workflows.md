---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d948c1b119519810149e91e1899114f077f8f88bfdcd53c24c0d3a820fa03ce0
title: Learn About Financial Authorization Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_finauth_learn_about_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_learn_about_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baefa1d28e288d3f7da7af261bb32a13d9c49be42bf80b04060315b4a688a744
description: Authorization workflows ensure that the financial decisions your team members make align with their skills and experience. Use an authorization workflow to establish financial controls and automatically route requests for financial approval to the appropriate supervisors and managers.
products:
  - Insurance
release: "264"
---
# Learn About Financial Authorization Workflows

Authorization workflows ensure that the financial decisions your team members make align with their skills and experience. Use an authorization workflow to establish financial controls and automatically route requests for financial approval to the appropriate supervisors and managers.

![Diagram that shows users authorized to pay or approve different amounts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/ufa_diagram_approvalchain.png)

New team members handle smaller, straightforward claims. More senior team members handle the more complex and expensive claims. Keep this in mind when you configure separate limits on how much users can pay or approve for losses, and how much they can pay or approve for expenses. With limits in place, your workflow can efficiently route financial approval requests to users with greater authority.

Pre-configured tools in Insurance give you a head start on a financial authorization workflow.

- A User Financial Authority user interface lets team leaders define transaction threshold amounts for their team members. This feature uses Salesforce sharing rules.
- Services run for claim financial transactions determine if a user is attempting to exceed their maximum threshold.
- Status values govern financial authority processes.
- Workflows within Salesforce approval processes ensure team leaders don't exceed their own maximum thresholds when they approve financial transactions.
- Salesforce flows govern Approve and Reject actions in approval processes.

You're responsible for these parts of the workflow:

- Understand default status values and make sure your end-to-end process uses status values consistently across custom settings, flows, and services.
- Configure payment processes to run the financial authority service.
- Create your own approval process.

Example: Judith is a Claims Adjuster on Stephen's Claims Team. Stephen gives her the authority to pay up to $400 for losses. In his configuration, he doesn't specify a particular product, so Judith's $400 limit applies to losses for coverages on any product.

![User Financial Authority record that sets an approval limit of $400](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/ufa_claimadj1loss.png)

If Judith attempts to pay one or more payment details all at once, `InsClaimItemService: claimCoverageValuation` makes sure she has the authority to pay all of them given what's already been paid for that coverage. If the total amount Judith's attempting to pay pushes her over the threshold she can pay for a coverage, a warning appears. It lets her know that the payment attempt was unsuccessful, and an approval request is sent to her supervisor.

![Warning that appears when a user's payment attempt is over their limit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/ufa_claim_authority_error.png)

To keep things simpler for financial authority approvers like Stephen and his manager, only one approval request is generated for a claim at a time.

- **[Building Blocks of Your Workflow](https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_building_blocks.htm&release=264.0.0&type=5)**  
    Pre-configured tools in Insurance give you a head start on a financial authorization workflow. These tools drive records through the financial authorization workflow by evaluating whether users have the authority to pay or approve amounts. Based on the results of this evaluation, the tools update status values in claims, claim coverages, and claim coverage payment details.