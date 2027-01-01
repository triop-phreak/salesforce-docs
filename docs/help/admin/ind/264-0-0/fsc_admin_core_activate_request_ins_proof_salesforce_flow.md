---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09f488cfa286bf2251ca387fd9f7149816abb288bd79995d7b99e406ca1d987b
title: Clone and Activate the Process Insurance Proof Request Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_activate_request_ins_proof_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_activate_request_ins_proof_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 226a3f4d9b8413f063c253a7b9c01932455676f37f79d80fedd8ac0bb3b8ec71
description: Use the Process Insurance Proof Request orchestration to show your service reps the step-by-step instructions to submit an insurance proof request for a user. Customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone and Activate the Process Insurance Proof Request Flow

Use the Process Insurance Proof Request orchestration to show your service reps the step-by-step instructions to submit an insurance proof request for a user. Customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Clone the Process Insurance Proof Request orchestration template and activate a new version in your org. The orchestration provides a declarative process automation that contains a sequence of stages and steps. A stage contains interactive and background steps. Interactive steps have an assigned user and run a designated screen flow. Background steps launch a flow that’s automatically run by the system and requires no user interaction. The interactive and background steps are required to fulfill the request for proof of insurance that is submitted.

A service rep working on a case uses the Process Insurance Proof Request orchestration to review an insurance proof request, submit the request, and either update the case record or notify the case owner that the update failed. The orchestration contains these business stages.

- Notify Account and Close Case: If the insurance proof can be created, email the policy holder that a request was made for a proof of insurance and that the proof is available for download for a specified period. If the proof of insurance was created, the case associated with the request is closed.
- Notify Case Owner of Failed Request: Assigns a work item to the service catalog request record owner that notifies them that the insurance proof request failed. To customize the failure message shown to the record owner, update the Display Service Request Status Screen element in the Service Process: Show Asynchronous Apex Action Callout Status flow.

- **[Create and Activate the Orchestration Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_and_activate_orchestration_flow.htm&release=264.0.0&type=5)**  
    Create an orchestration flow that creates an insurance proof for an account, notifies service reps that the proof is downloadable, and closes the case associated with the request.
- **[Create an Apex Class](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_apex_class.htm&release=264.0.0&type=5)**  
    Create an Apex class to send an email with attachment to the user who requests an insurance proof.
- **[Update the Flow to Call the Apex Class](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_update_flow_to_call_apex_class.htm&release=264.0.0&type=5)**  
    Call the Apex class to send an email with attachment to the policyholder when a case is closed by updating the Send Email with Attachment To Policy Holder action in the Flow.