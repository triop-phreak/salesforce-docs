---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9945fdc2ce1716b426f71c8c635c244817125343df0f201a9c59adebb5e31b5f
title: Claim Financials Component Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_financials_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_financials_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a98193925f1f86a4285e7334304b0b753eccd4d245bc8c95effe22f3c01a290
description: The Claim Financials lighting web component (LWC) is the central workspace where claim adjusters manage all financial aspects of a claim. This process starts after the First Notice of Loss (FNOL), after the system has created the foundational claim records, such as coverages, participants, and involved items. This component provides the capabilities needed to evaluate and then settle the claim.
products:
  - Insurance
release: "264"
---
# Claim Financials Component Overview

The Claim Financials lighting web component (LWC) is the central workspace where claim adjusters manage all financial aspects of a claim. This process starts after the First Notice of Loss (FNOL), after the system has created the foundational claim records, such as coverages, participants, and involved items. This component provides the capabilities needed to evaluate and then settle the claim.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

The Claim Financials LWC features a hierarchical data grid that empowers adjusters to efficiently organize loss and expense data grouped by coverages and claim items. This grid offers robust search, sort, and filtering capabilities, making it easy to find and manage specific information. Adjusters can also perform critical in-context actions directly from the grid, such as initiating payments or managing coverages, streamlining their workflow. The LWC supports comprehensive claim coverage management, enabling users to create and manage loss and expense items under open coverages.

To aid in informed decision-making, the Financial Dashboard provides real-time financial intelligence through visual summaries. This dashboard presents critical data, including insights into policy limits, payment progress, and the overall financial health of claims. Administrators have the flexibility to configure the entire experience, tailoring the layout, data views, and available actions to align with specific business processes.

- **[Add the Claim Financials Component to the Claim Record Details Page](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_add_claim_financials_component.htm&release=264.0.0&type=5)**  
    Use Lightning App Builder to add the Claim Participants Lightning web component to the claim record details page.
- **[Claim Financials Setup and Runtime Experience](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_dynamic_data_capture.htm&release=264.0.0&type=5)**  
    Use the configuration-driven framework for Claim Coverage Payment Detail (CCPD) forms to tailor the payment details data capture process as per your business needs. Define both the user interface layout and the underlying calculation logic without requiring custom code. The result is a dynamic system that ensures data is captured accurately and efficiently, adapting automatically to the context of the claim.
- **[Claim Financials Setup](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_financial_setup.htm&release=264.0.0&type=5)**  
    Claims admins manage the entire setup process to operationalize the claims financials system, including payment status mapping, limit tracking, and financial authority for payments.
- **[Configurable Status to Action Mapping for Claim Payments](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_status_and_action_mapping.htm&release=264.0.0&type=5)**  
    Claim admins manage business-specific claim workflows by mapping org specific dynamic Claim Coverage Payment Detail (CCPD) statuses to non-configurable CCPD static enums, such as Draft, Paid, Pending Authority, Authority Approved, and Authority Denied, and configuring allowed actions accordingly.
- **[Customize Data Entry and Calculations for Claim Coverage Payments](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_payment_detail_configuration.htm&release=264.0.0&type=5)**  
    Configure the fields that a claim adjuster fills to add a loss or expense item for a claim coverage. Use the fields in your custom Expression Sets or Integration Procedures to calculate the adjusted claim amount and process limits with contextual data.
- **[Hierarchical Limit Processing for Child Policy Coverages](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_coverage_hierarchy.htm&release=264.0.0&type=5)**  
    Policy coverages use parent-child relationships to cap the overall exposure for a group of child coverages that have their own terms or limits. With hierarchical limit processing, limit consumption for a claim payment on a child coverage causes an identical deduction from the parent and higher-level coverage limits. The hierarchical consumption keeps the aggregate caps accurate at every level without manual tracking.
- **[Financial Authority for Claim Payments](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_financial_authority.htm&release=264.0.0&type=5)**  
    Control the amount that an adjuster can pay out for a claim by defining their financial authority. When a payment exceeds an adjuster’s authority, a request for authority is sent to a supervisor. The adjuster can complete the payment if the request is approved.
- **[First Notice of Loss](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_fnol.htm&release=264.0.0&type=5)**  
    When policyholders, brokers, or insurance reps first report a loss to an insurance carrier, they use the First Notice of Loss (FNOL) flow. Insurance carriers set up this FNOL flow by using Omniscripts. Omniscripts provide the interface that policyholders, insurance carrier brokers, or insurance reps use to file a claim. This FNOL flow starts the claims processing and supports the submission of documents to support the claim. On the backend, the flow uses the verifyPolicyCoverage API to confirm if the policyholder has an active coverage on the date of the loss. Then, it uses the createClaim API to create the initial claim record and the updateClaim API to update the claim details with additional information.
- **[Work with Claim Financials](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_work_clm_fin.htm&release=264.0.0&type=5)**  
    Claims adjusters can get a quick overview of claims and related tasks, and then dive into the management of individual claims.