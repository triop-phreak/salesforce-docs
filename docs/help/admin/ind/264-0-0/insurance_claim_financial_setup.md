---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f8a18f53f19b38ab56129e00eaa16024e6676032a1185bf0291b05bbeaabf45
title: Claim Financials Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_financial_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_financial_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5d3080b307cec173b23f651eccd7c9836326d0e318affe3b2240bff33cbe8ba
description: Claims admins manage the entire setup process to operationalize the claims financials system, including payment status mapping, limit tracking, and financial authority for payments.
products:
  - Insurance
release: "264"
---
# Claim Financials Setup

Claims admins manage the entire setup process to operationalize the claims financials system, including payment status mapping, limit tracking, and financial authority for payments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

Watch this video to learn how to set up claim financials.

If you aren't able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-global/_corporate/images/play_btn.png) Set Up Claim Financials](https://salesforce.vidyard.com/watch/RPUN6yXyaCBojaDABmYf3a).

1. **Map payment status:** Claim admins start by mapping the non-configurable CCPD static status to org-specific CCPD dynamic status. This alignment makes sure that the correct user interface buttons and API automations are active at the right times. It enforces both standard and custom actions on the claim financial UI and supports mapping many dynamic statuses to a static status. See [Configurable Status to Action Mapping for Claim Payments](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_status_and_action_mapping.htm&release=264.0.0&type=5 "Claim admins manage business-specific claim workflows by mapping org specific dynamic Claim Coverage Payment Detail (CCPD) statuses to non-configurable CCPD static enums, such as Draft, Paid, Pending Authority, Authority Approved, and Authority Denied, and configuring allowed actions accordingly.").
2. **Map prebuilt or custom payment details actions:** Next, claim admins map both pre-built and custom payment detail actions to the relevant statuses. These actions include creating, canceling, deleting, and paying claims. In addition, admins can expose custom actions that enforce specific status-based functionalities. See [Configure Manageable Actions](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_manageable_actions.htm&release=264.0.0&type=5 "Configure the actions that an adjuster can take based on the payment status of a claim coverage payment detail record. Choose from standard actions, or add your own custom actions built with flows you create in your org. For example, enable the Edit, Pay, Delete, and Pay Ex Gratia actions when the payment status is Draft. Some statuses have preconfigured default actions. For example, the Paid status has a default Cancel Payment action.").
3. **Set up financial authority:** Define payment approval limits for adjusters and approvers, and configure the flow approval process that routes payments beyond a user's limit to a manager for review. See [Financial Authority for Claim Payments](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_financial_authority.htm&release=264.0.0&type=5 "Control the amount that an adjuster can pay out for a claim by defining their financial authority. When a payment exceeds an adjuster’s authority, a request for authority is sent to a supervisor. The adjuster can complete the payment if the request is approved.").
4. **Attribute Scopes for Limit Tracking:** Claim admins then map attribute scopes to policy or coverage attributes. This step is crucial for maintaining accurate balances and making sure that data is audit-ready. By correctly mapping these attributes, limits and adjustments are posted to the appropriate categories for accurate and compliant financial records. See [Product Attribute Scope Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_prd_att_scope_mapping.htm&release=264.0.0&type=5 "As a claim admin, you can configure a product with product attribute scopes. These scopes are used to enforce policy limits, such as deductibles, copays, limits, coinsurance, and out-of-pocket max on attributes associated with coverage and root products. These attributes have specific definitions that make sure that the claims management system enforces their policy limit requirements. To use a coverage or root attribute in claims with specific tracking to enforce a policy limit, create it as a record in the Product Attribute Scope entity and add it to either or both the root coverage and policy coverage overrridden attributes. Use the Product Attribute Scope to track the consumption of policy limits, such as deductibles, copays, coinsurance, and out-of-pocket maximums, through a claim for a policy.").
5. **Extend Limit Tracking Logic:** Finally, admins can extend the limit tracking logic by attaching expression sets or integration procedures. The extension enables the calculation of adjustments and the processing of limits by using custom algorithms. This extension preserves standardized, audit-ready outputs while providing the flexibility to accommodate the organization's unique needs. The result is a no-code configuration that provides claim adjusters with the right actions, ensuring they can efficiently and accurately manage claims. See [Custom Setup for Calculating Adjustments and Processing Limits](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_custom_logic.htm&release=264.0.0&type=5 "You can extend or override the default adjustment and limit processing logic based on your product configuration, locale-specific compliance needs, or customer-specific rules, while maintaining consistency within the core claim adjudication workflow.").