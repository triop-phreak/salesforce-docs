---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2d7cf73a65961f6b77338de95b5d376606e532c0d949b4904152754cc8a6f8f
title: Set Up Financial Authority
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_set_up_financial_authority.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_set_up_financial_authority.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 534fb376e1ac32294223f38469bedfb3f1d4a73145d4e42ccb7ff637d9ccd904
description: Map status values to actions. Define an adjuster's financial authority. Configure the flow approval process that routes payments that exceed an adjuster's financial authority to a supervisor for review.
products:
  - Insurance
release: "264"
---
# Set Up Financial Authority

Map status values to actions. Define an adjuster's financial authority. Configure the flow approval process that routes payments that exceed an adjuster's financial authority to a supervisor for review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

1. [Configure Static to Dynamic Status Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_create_status_action_mapping.htm&release=264.0.0&type=5 "Map predefined static values for the status of a claim coverage payment detail record to dynamic values based on your organization’s needs. Make sure that you map at least one dynamic value for each static value."). Map the Pending Authority, Authority Approved, and Authority Denied statuses.
2. [Configure Manageable Actions](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_manageable_actions.htm&release=264.0.0&type=5 "Configure the actions that an adjuster can take based on the payment status of a claim coverage payment detail record. Choose from standard actions, or add your own custom actions built with flows you create in your org. For example, enable the Edit, Pay, Delete, and Pay Ex Gratia actions when the payment status is Draft. Some statuses have preconfigured default actions. For example, the Paid status has a default Cancel Payment action."). Map the actions that adjusters can take for the Pending Authority, Authority Approved, and Authority Denied statuses.
3. [Configure User Financial Authority Records](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_user_financial_authority.htm&release=264.0.0&type=5 "Assign claim payment approval limits to adjusters and approvers for each coverage product and financial type. Effective dates decide whether a limit applies when an adjuster attempts a payment.").
4. [Set Up an Org-Wide Email Address for Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_create_org_wide_email_address.htm&type=5&language=en_US).
5. [Set Up a Custom Notification Type to Notify Users](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_authority_notification_type.htm&release=264.0.0&type=5 "Create a custom notification type for the Claims: Notify User flow to use when notifying users about financial authority approval requests.").
6. Give users access to the Payment Initiated By field on the Claim Coverage Payment Detail object. See [Modify Field Access Settings](https://help.salesforce.com/s/articleView?id=platform.modifying_field_access_settings.htm&type=5&language=en_US).
7. [Clone and Configure the Flow Approval Process](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_authority_approval_flows.htm&release=264.0.0&type=5 "Make a copy of the Claims: Process Financial Authority Approval Requests flow approval process template. Configure the steps in your copy to use the associated flows.").

Review how approvers approve or reject requests. See [Review Financial Authority Approval Requests](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_review_authority_requests.htm&release=264.0.0&type=5 "Review a claim payment request assigned to you, and approve or reject it. The process checks your authority before it approves the payment, and routes requests that exceed your limit to the next approver.").

- **[Configure User Financial Authority Records](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_user_financial_authority.htm&release=264.0.0&type=5)**  
    Assign claim payment approval limits to adjusters and approvers for each coverage product and financial type. Effective dates decide whether a limit applies when an adjuster attempts a payment.
- **[Set Up a Custom Notification Type to Notify Users](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_authority_notification_type.htm&release=264.0.0&type=5)**  
    Create a custom notification type for the Claims: Notify User flow to use when notifying users about financial authority approval requests.
- **[Clone and Configure the Flow Approval Process](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_authority_approval_flows.htm&release=264.0.0&type=5)**  
    Make a copy of the Claims: Process Financial Authority Approval Requests flow approval process template. Configure the steps in your copy to use the associated flows.
- **[Financial Authority Flow Templates for Claims](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_authority_flow_templates.htm&release=264.0.0&type=5)**  
    Review the purpose and state of the six flow templates that route claim payments for financial authority approval.