---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fdfd0f7d4f61e6b6a8e44e0cd9abfe3905884a8ade459d7b1b741ad4c8279ee
title: Object State Transition Action Scenarios in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_object_state_transition_action_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_object_state_transition_action_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8790ebc0de73e25be26f534e020d7a16e3ae993ae2889cab13781e26b62d067
description: These scenarios contain important information to keep in mind when configuring actions for a contract.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Object State Transition Action Scenarios in Salesforce Contracts

These scenarios contain important information to keep in mind when configuring actions for a contract.

## Scenario 1

The contract status doesn’t change because Apex class logic and state transition mapping doesn’t match. Here’s an example:

1. Contract is in Draft state.
2. You configure:
    
    - An object state action definition using Apex Type DraftToInApproval.
    - An object state transition action from Draft to In Approval for the DraftToInApproval action.
    - An Apex class called ChangeStatus.apxc, with logic that moves the contract from Draft to Canceled.
3. When you click **DraftToInApproval**, the contract doesn’t move from Draft to In Approval. The Apex class executes the defined logic and moves the contract from Draft to Canceled as an intermediate state.
4. If the object state transition includes a transition that moves the contract from Canceled to In Approval, then the contract returns to the initial Draft state.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note To transition the contract from Draft to In Approval state, you must create an object state transition from Canceled to In Approval.
5. The final state of the contract is Draft.

## Scenario 2

The contract status changes even though Apex class logic and state transition mapping don’t match—because the object state transition includes all required transitions. Here’s an example:

1. Contract is in Draft state.
2. You configure:
    
    - An object state action definition using Apex Type DraftToCanceled.
    - An object state transition action from Draft to Canceled for the DraftToCanceled action.
    - An Apex class called StatusChange.apxc, with logic that moves the contract from Draft to In Approval.
3. When you click **DraftToCanceled**, the contract moves from Draft to In Approval to Canceled because there is a default transition from InApproval\_To\_Canceled.
4. Final state of the contract is Canceled.

## Scenario 3

The contract status doesn’t change when you click the object state action button because the Apex class execution already updated the contract status. Here’s an example:

1. Contract is in Draft state.
2. You configure:
    
    - An object state action definition using Apex Type DraftToInApproval.
    - An object state transition action from Draft to In Approval for the DraftToInApproval action.
    - An Apex class called ChangeStatus.apxc, with logic that moves the contract from Draft to In Approval.
3. When you click **DraftToInApproval**, since the contract is already In Approval Process because the Apex class has already executed the logic defined in the class which moves the contract from Draft to In Approval as an intermediate state. Therefore, the contract status remains In Approval as it’s a valid state.
4. Final state of the contract is In Approval.

## Scenario 4

An object state definition has multiple associated object state transition actions. The object state transition actions have the same From state and different To states. The Salesforce Contracts application updates the status of contracts based on the defined transitions and actions. If there are differences between Apex class logic and defined transitions, the application attempts to follow the defined transitions. Here’s an example:

1. Contract is in Draft state.
2. You configure:
    
    - An object state action definition using Apex Type DraftToFinalStatus.
    - An object state transition action from Draft to In Approval for the DraftToFinalStatus action.
    - An object state transition action from Draft to Activated for the DraftToFinalStatus action.
3. Here are two options for configuring an Apex class and their resulting outcomes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note For the Apex calls in this scenario to succeed, the finalStatusValue parameter is mandatory.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:30%">
              <col style="width:70%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21004e276">Option</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21004e279">Scenarios</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d21004e276 ">Create an Apex class called ChangeStatus.apxc, with logic that moves the contract from Draft to In Approval.</td>

                <td data-label="Scenarios" class="slds-cell-wrap" style="vertical-align:top;" headers="d21004e279 ">
                  <ul>
                    <li>
                      <p>If the finalStatusValue is set to In Approval Process, the contract moves from Draft to In Approval Process.</p>
                    </li>

                    <li>
                      <p>If finalStatusValue is set to Activated, the transition fails because the path isn’t defined from In Approval Process to Activated. The contract remains in Draft state.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d21004e276 ">Create an Apex class called ChangeStatus.apxc, with logic that moves the contract from Draft to Activated.</td>

                <td data-label="Scenarios" class="slds-cell-wrap" style="vertical-align:top;" headers="d21004e279 ">
                  <ul>
                    <li>
                      <p>If the finalStatusValue is set to Activated, the contract moves from Draft to Activated.</p>
                    </li>

                    <li>
                      <p>If finalStatusValue is set to In Approval Process, the transition fails because the path isn’t defined from Activated to In Approval Process. The contract remains in Draft state.</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>