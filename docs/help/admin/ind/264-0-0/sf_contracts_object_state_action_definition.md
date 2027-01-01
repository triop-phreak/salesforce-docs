---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4947a0033e28a4fd6aba8cd34dfca4ce91e2e9421218c9209966e3073950ba0
title: Object State Action Definition in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_object_state_action_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_object_state_action_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b8d10f6f6c104098265d62bd5be411e174da7bd7df83fac319c51b714e2794d
description: Object State Action Definition contains details of an action, including the type of action Apex or Omniscript and the defined behavior of an action when called. For example, on an activated contract, there is a custom action called Endcontract that is configured to move the contract to terminated.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Object State Action Definition in Salesforce Contracts

Object State Action Definition contains details of an action, including the type of action Apex or Omniscript and the defined behavior of an action when called. For example, on an activated contract, there is a custom action called Endcontract that is configured to move the contract to terminated.

You can create multiple object state action definitions for an object state transition action and vice versa.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_tip.png)

Tip Avoid modifying standard object state action definitions provided with your Salesforce Contracts license, as changes can cause unexpected behavior. To customize behavior or add an invocable Apex class and method, clone the standard object state action definition and use the cloned version instead. To determine whether an object state action definition is standard or custom, check the Is System field on the record. A check mark indicates a standard definition, and a blank value indicates a custom definition.

The contract state value changes when you execute the object state action definition. Here are a few variations on how an Apex class or Omniscript handles the state values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68145e37">Apex</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68145e39">Omniscript</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Apex" class="slds-cell-wrap" style="vertical-align:top;" headers="d68145e37 ">Salesforce Contracts uses Apex class to trigger state transitions. Apex classes run at a system level, not at a user level.</td>
            <td data-label="Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d68145e39 ">Omniscript is customizable; configuration required for state transitions in Omniscript.</td>
          </tr>
          <tr class="">
            <td data-label="Apex" class="slds-cell-wrap" style="vertical-align:top;" headers="d68145e37 ">
              <p>You can execute Apex actions from the contract actions API or from Salesforce Contracts. Implement Apex class callouts asynchronously.</p>
              <p style="margin-bottom:0;">Salesforce doesn't recommend running the Apex class directly.</p>
            </td>
            <td data-label="Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d68145e39 ">You can call Omniscript custom action only from Salesforce Contracts UI.</td>
          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_warning.png)

Warning Any callout requests, such as HTTP, that you make while working on settings or an implementation that’s outside of Salesforce could be irreversible. Implement the rollBackAction hook in your Apex class to revert changes made outside of Salesforce. Salesforce Contracts application triggers the rollBackAction hook in case of a failure during action execution, but doesn’t guarantee success because the changes were made outside of Salesforce.

## Create an Object State Action Definition using an Apex Class

To create custom action buttons, create object state action definitions that are associated with Apex classes. Configure the associated Apex class in the Developer Console before creating an object state action definition.

 
| User Permissions Needed |   |
| --- | --- |
| To define, edit, delete, set security, and set version settings for Apex classes: | Author Apex |
| To run Apex tests: | View Setup and Configuration |

1. From the App Launcher, find and select **Object State Action Definition**.
2. Click **New**.
3. Enter these details:
    
    - **API Name**: A unique API name. For example, DraftToSigned.
    - **Name**: The button display name.
    - **Invocable Class Name**: The name of the Apex invocable class you created.
    - **Invocable Method Name**: The name of the Apex invocable class method. For example, executeAction.
    - **Action Type**: Apex
        
        The action type for the object state action definition: Apex or Reference Object.
    - **Reference Object**: The Reference Object associated with the Object State Action Definition.
4. Save your changes.

**See Also**

[Create an Apex Class for Object State Action Definition](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_an_apex_class_for_object_state_action_definition.htm&release=264.0.0&type=5 "Create an invocable Apex class in the Developer Console for each of the object state action definitions (custom actions).")

## Create an Object State Action Definition using Omniscript

To create custom actions, create Object state action definitions that reference Omniscripts. Create the associated Omniscript before creating an object state action definition.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important

- Omniscripts associated with an object state action definition won’t automatically initiate state transitions. Define state transitions in the Omniscript.
- You can only make API calls from the Salesforce Contracts UI.
- You can’t call API for action type: Omniscript.
- You must have the Omnistudio permission set license.

1. From the App Launcher, find and select **Object State Action Definition**.
2. Click **New**.
3. Enter these details:
    
    - **API Name**: A unique API name. For example, DraftToSigned.
    - **Name**: The display name of the object state action definition.
    - **Action Type**: Reference Object
    - **Reference Object**: Select the Omniscript to associate with the object state action definition.
4. Save your changes.

**See Also**

[Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_8355.htm&type=5&language=en_US)