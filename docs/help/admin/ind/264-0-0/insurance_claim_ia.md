---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8ce3ce1c6fa8522b1c8d729927e15c7faf4bbbb9dd082147b4417a47e597924
title: Invocable Actions for Insurance Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_ia.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_ia.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c21f3f926f3c79c089f3552b48797a9157ff526f898972a0c49e298da208bcc6
description: Use the invocable actions in Salesforce Flows to manage claims.
products:
  - Insurance
release: "264"
---
# Invocable Actions for Insurance Claims Management

Use the invocable actions in Salesforce Flows to manage claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

| invocable Action | description |
| --- | --- |
| createPolicyLimits | Use this action to create insurance policy limit records for policy coverage and root attributes. |
| verifyPolicyCoverage | Use this action to verify the coverage of an insurance policy. |
| createClaim | Use this action to create a claim. |
| updateClaim | Use this action to update a claim. |
| getClaim | Use this action to get details of a claim. |
| invokeUnderwritingRules | Use this action to start underwriting rules for different insurance object records at run time. |
| openClaimCoverage | Use this action to open a claim coverage. |
| updateClaimCoverage | Use this action to update a claim coverage. |
| getInsPolicyCurrentStandings | Use this action to get the current standings of the insurance policy limits. |
| calculateAdjustments | Use this action to calculate the adjusted amount for a loss item. |
| createClaimCvrPaymentDetail | Use this action to create a claim coverage payment detail record. |
| editClaimCvrPaymentDetail | Use this action to change the details in a claim coverage payment detail record. |
| cancelClaimCvrPaymentDetail | Use this action to cancel a claim coverage payment detail record. |
| deleteClaimCvrPaymentDetail | Use this action to delete a claim coverage payment detail record. |
| payClaimCvrPaymentDetail | Use this action to pay a claim coverage payment detail record. The action checks the payer's financial authority before proceeding with the payment. |
| payClaimCvrPaymentDetailInBulk | Use this action to pay multiple claim coverage payment detail records in bulk and receive a request ID to track the payment status. The action checks the payer's financial authority before proceeding with the payment. |
| recalculateAdjustments | Use this action to calculate the adjusted amount for a loss item when you update the claimed amount in a claim coverage payment detail record. |
| payExGratiaClaimCvrPymtDetail | Use this action to process an ex gratia payment for a loss-type claim coverage payment detail record. The action checks the payer's financial authority before proceeding with the payment. |
| Check Financial Authority | Use this action to check whether the current user has the financial authority to approve the adjusted amount of a claim coverage payment detail record. The action takes a payment detail ID. It returns whether a financial authority record is configured for the user and user has financial authority, if the payment is allowed, and the maximum approval amount. |

#### See Also

- [Insurance Claims Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/insurance_claim_invocable_actions_parent.htm)