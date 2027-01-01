---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3f147f1cd4dc3708223b7a1fcc8b644a45f6db007800c09db49511d0a0a070d
title: Default Transitions and Actions in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_default_contract_states_and_predefined_contract_actions_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_contract_states_and_predefined_contract_actions_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5980def97a75955c00a535b503ae5db64ff247c112d5433527bd0e23c10e1f89
description: This reference shows the complete relationship between contract states, the actions available in each state, and the resulting state after each action runs.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Default Transitions and Actions in Salesforce Contracts

This reference shows the complete relationship between contract states, the actions available in each state, and the resulting state after each action runs.

## How Actions Appear on a Contract

Salesforce Contracts shows an action button on a contract record only when both conditions are true:

- A valid transition exists from the contract's current state to the action's target state.
- The user has the required permission sets (at minimum, ContractMgmtRuntime and DocGenRuntimeUser).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note System actions (Send for Signature, Revoke Signature, and Update Envelope Status) work only with the predefined contract states. These actions fail if you configure them to transition to custom state values.

## States, Actions, and Transitions

This table shows every default transition: the starting state, the action that triggers the transition, the resulting state, and any associated workflow.

   
| From State | Action | To State | Workflow |
| --- | --- | --- | --- |
| Draft | Submit for Approval | In Approval Process | Triggers approval workflow |
| Draft | Cancel Contract | Canceled | — |
| In Approval Process | Approved (by approver) | Negotiating | Approval workflow completes |
| In Approval Process | Rejected (by approver) | Rejected | Approval workflow completes |
| In Approval Process | Cancel Approval | Draft | Cancels approval workflow |
| In Approval Process | Cancel Contract | Canceled | Cancels approval workflow |
| Rejected | Re-draft Contract | Draft | — |
| Rejected | Cancel Contract | Canceled | — |
| Negotiating | Send for Signature | Awaiting Signature | Creates DocuSign envelope |
| Negotiating | Re-draft Contract | Draft | — |
| Negotiating | Cancel Contract | Canceled | — |
| Awaiting Signature | Update Envelope Status (signed) | Signed | Queries DocuSign status |
| Awaiting Signature | Update Envelope Status (declined) | Signature Declined | Queries DocuSign status |
| Awaiting Signature | Revoke Signature | Negotiating | Revokes DocuSign envelope |
| Awaiting Signature | Cancel Contract | Canceled | — |
| Signature Declined | Re-draft Contract | Draft | — |
| Signature Declined | Cancel Contract | Canceled | — |
| Signed | Activate Contract | Activated | — |
| Activated | Terminate Contract | Contract Terminated | — |
| Activated | (System) Expiration | Contract Expired | — |

## Default Object State Transition Records

These are the Object State Transition records created by the ContractManagement license. Each record defines one allowed path from one state to another.

The default Contract Lifecycle Management Object State Definition includes 19 transition records:

  
| Transition Record Name | From State | To State |
| --- | --- | --- |
| Draft\_To\_InApproval | Draft | In Approval Process |
| Draft\_To\_Cancelled | Draft | Canceled |
| InApproval\_To\_Rejected | In Approval Process | Rejected |
| InApproval\_To\_Negotiating | In Approval Process | Negotiating |
| InApproval\_To\_Canceled | In Approval Process | Canceled |
| InApproval\_To\_Draft | In Approval Process | Draft |
| Rejected\_To\_Canceled | Rejected | Canceled |
| Rejected\_To\_Draft | Rejected | Draft |
| Negotiating\_To\_Draft | Negotiating | Draft |
| Negotiating\_To\_AwaitingSignature | Negotiating | Awaiting Signature |
| Negotiating\_To\_Canceled | Negotiating | Canceled |
| AwaitingSignature\_To\_Signed | Awaiting Signature | Signed |
| AwaitingSignature\_To\_SignatureDeclined | Awaiting Signature | Signature Declined |
| AwaitingSignature\_To\_Negotiating | Awaiting Signature | Negotiating |
| AwaitingSignature\_To\_Canceled | Awaiting Signature | Canceled |
| SignatureDeclined\_To\_Canceled | Signature Declined | Canceled |
| SignatureDeclined\_To\_Draft | Signature Declined | Draft |
| Signed\_To\_Activated | Signed | Activated |
| Activated\_To\_Expired | Activated | Contract Expired |
| Activated\_To\_Terminated | Activated | Contract Terminated |

## Predefined Dynamic Action Definitions

These are the Object State Action Definition records created by the ContractManagement license. Each record defines one action that can trigger a state transition.

 
| Action | Description |
| --- | --- |
| Submit for Approval | Submits the contract for internal approval and triggers the configured approval workflow. |
| Cancel Contract | Cancels the contract. If the contract is in the approval process, then the approval request is canceled first. |
| Re-draft Contract | Returns the contract to Draft status for further editing. |
| Send for Signature | Sends the latest contract document version to DocuSign for the customer's e-signature. |
| Revoke Signature | Revokes the DocuSign envelope and returns the contract to Negotiating status. |
| Update Envelope Status | Queries DocuSign for the latest signature status. Moves the contract to Signed or Signature Declined based on the response. |
| Activate Contract | Activates the contract after signing is complete. |
| Terminate Contract | Terminates the entire contract or specific contract lines. |