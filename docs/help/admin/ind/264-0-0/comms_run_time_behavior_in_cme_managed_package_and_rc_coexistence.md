---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 371c5d4b6f2e12767946416a63cfac5d8e7039993e66d98e0527ef5eb9f8887b
title: Run Time Behavior in CME Managed Package and RC Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_run_time_behavior_in_cme_managed_package_and_rc_coexistence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_run_time_behavior_in_cme_managed_package_and_rc_coexistence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 914bebed43a0848c1e3e67a595e2a1aefb7ce5631e092abe7e309787a192f344
description: Run time covers what CME MP and RC users actually see and do in the system. The boundary rule differs by operating model. Under separate users, the assigned app (CME MP or RC) is the single source of truth for what each user experiences. Permissions enforce the boundary by restricting each user to their app's surfaces. Under shared users, where a shared user carries both apps (CME MP and RC). Permissions can no longer enforce the boundary, it shifts to the record's differentiator such as record type or SourceApp__c, supported by app-scoped surfaces and validation rules. The differentiator and validation rules are the intended enforcement mechanism under a shared user; because how completely they prevent cross-app record creation depends on your configuration, validate enforcement in your environment. All run-time surfaces such as listing pages, record pages, actions, and automation, should be configured to respect this boundary.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Run Time Behavior in CME Managed Package and RC Coexistence

Run time covers what CME MP and RC users actually see and do in the system. The boundary rule differs by operating model. Under separate users, the assigned app (CME MP or RC) is the single source of truth for what each user experiences. Permissions enforce the boundary by restricting each user to their app's surfaces. Under shared users, where a shared user carries both apps (CME MP and RC). Permissions can no longer enforce the boundary, it shifts to the record's differentiator such as record type or SourceApp\_\_c, supported by app-scoped surfaces and validation rules. The differentiator and validation rules are the intended enforcement mechanism under a shared user; because how completely they prevent cross-app record creation depends on your configuration, validate enforcement in your environment. All run-time surfaces such as listing pages, record pages, actions, and automation, should be configured to respect this boundary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition</td></tr></tbody></table>

- **[Opportunity, Quote, and Order Capture](https://help.salesforce.com/s/articleView?id=ind.comms_opportunity_quote_and_order_capture.htm&release=264.0.0&type=5)**  
    The record type is the differentiator for Opportunity, Quote, and Order. CME MP uses its out-of-the-box record types, while customer implementations must create net-new custom record types for RC. This is necessary because RC has no out-of-the-box record types for these objects, yet the new record picker forces a selection.
- **[OM and DRO Order Fulfillment Flow](https://help.salesforce.com/s/articleView?id=ind.comms_om_and_dro_order_fulfillment_flow.htm&release=264.0.0&type=5)**  
    Each engine (CME MP or RC) fulfills end-to-end within its own pipeline, but cross-engine account contamination can cause failures, making separate accounts and strict submit-path discipline essential.