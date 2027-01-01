---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c332d6e6ae94d083422932a157d98918c1ca272b5074827ab9458fc144bdb5b6
title: Configurable Status to Action Mapping for Claim Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_status_and_action_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_status_and_action_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e232a2782589d66a5be5c5ba4100271af0ce47eac9ea29950c385d0cfdabba55
description: Claim admins manage business-specific claim workflows by mapping org specific dynamic Claim Coverage Payment Detail (CCPD) statuses to non-configurable CCPD static enums, such as Draft, Paid, Pending Authority, Authority Approved, and Authority Denied, and configuring allowed actions accordingly.
products:
  - Insurance
release: "264"
---
# Configurable Status to Action Mapping for Claim Payments

Claim admins manage business-specific claim workflows by mapping org specific dynamic Claim Coverage Payment Detail (CCPD) statuses to non-configurable CCPD static enums, such as Draft, Paid, Pending Authority, Authority Approved, and Authority Denied, and configuring allowed actions accordingly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

This setup enables claim adjusters to perform context-aware actions on financial items. Admins map dynamic picklist values of Claim Coverage Payment Detail Status to static enum values such as Draft, Paid, Canceled, Deleted, Pending Authority, Authority Approved, and Authority Denied. The financial authority check and approval flow set the Pending Authority, Authority Approved, and Authority Denied values. Adjusters don't set them. Admins enable logic-driven actions such as Pay and Cancel that depend on a standardized, static Payment Status, regardless of custom dynamic values. After a payment is approved, the Pay action is available again. The system supports configurable business actions, including standard ones such as Pay and Delete, as well as custom flow-based actions tailored to customer needs. This approach provides a flexible, low-code setup for mapping and future-proofing claim workflows without hardcoding logic.

Admins can map multiple dynamic enums to a single static enum-based status and set one value as the default. This mapping enables the system to use the dynamic status to drive both UI and API behavior. Admins can also configure actions for a given status. By linking a flow to a dynamic status value, the flow appears as an action in the UI for any record with that status.

- **[Configure Static to Dynamic Status Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_create_status_action_mapping.htm&release=264.0.0&type=5)**  
    Map predefined static values for the status of a claim coverage payment detail record to dynamic values based on your organization’s needs. Make sure that you map at least one dynamic value for each static value.
- **[Edit Static to Dynamic Status Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_edit_st_mapping.htm&release=264.0.0&type=5)**  
    You can add a new dynamic value to an already mapped static value or change the default dynamic status value.
- **[Configure Manageable Actions](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_manageable_actions.htm&release=264.0.0&type=5)**  
    Configure the actions that an adjuster can take based on the payment status of a claim coverage payment detail record. Choose from standard actions, or add your own custom actions built with flows you create in your org. For example, enable the Edit, Pay, Delete, and Pay Ex Gratia actions when the payment status is Draft. Some statuses have preconfigured default actions. For example, the Paid status has a default Cancel Payment action.