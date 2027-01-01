---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32294d59184f27d8a38e8f82acd24f3514358744f9218028c90f934e85ba917c
title: Understand Claim Workflow Rules Runtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_undrstnd_wrkflw_rules_rntm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_undrstnd_wrkflw_rules_rntm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3810779f7e349ee3510798407fdf7d4643d29e47cff245d9390f8041e613bc09
description: The runtime phase is initiated automatically to evaluate a specific claim against the rules configured during design time.
products:
  - Insurance
release: "264"
---
# Understand Claim Workflow Rules Runtime

The runtime phase is initiated automatically to evaluate a specific claim against the rules configured during design time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

1. The process begins when an API call is made to the Rule Evaluation API, specifying the claim and the rule to be evaluated.
2. The API's first step is to call the Context Service to get the context definition of the object (Claim). This service retrieves the complete, hydrated context definition for the claim object, gathering all necessary data points required for evaluation.
3. The hydrated claim data, along with the rule definition, is passed to the Business Rules Engine (BRE). The BRE performs the core evaluation, comparing the claim's data against the rule's logic and returning an output (e.g. true or false).
4. Based on the evaluation output from the BRE, the associated actions are enqueued and executed by the Dynamic Revenue Orchestrator (DRO). When a rule condition is evaluated as true or false, specific actions are triggered.

- **[Example: Claim Transition from Draft to Payment Processing](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_example_clm_transition.htm&release=264.0.0&type=5)**  
    This example demonstrates how a Product Admin can configure conditions to transition a claim from Draft to either Payment Processing or Under Review.