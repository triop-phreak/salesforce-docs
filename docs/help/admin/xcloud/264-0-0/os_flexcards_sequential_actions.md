---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1602189098de6df4cc40b7105fbd3024311062194f91ff252d5bbb0b3ba9c260
title: Flexcards Sequential Actions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_sequential_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_sequential_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fe2b139ff18067731d561944236a0327b9062cb5ccbdb7121e13ce4e9aeb628
description: For the managed package runtime, enable an element or an event listener to execute sequential actions on a Flexcard. When there are multiple actions, the first action fires, completes, and then triggers the next action. You can use the response from the previous action to perform subsequent actions.
products:
  - Omnistudio
release: "264"
---
# Flexcards Sequential Actions (Managed Package)

For the managed package runtime, enable an element or an event listener to execute sequential actions on a Flexcard. When there are multiple actions, the first action fires, completes, and then triggers the next action. You can use the response from the previous action to perform subsequent actions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39767e44">
            <p style="margin-bottom:0;">Required Versions</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d39767e44 ">
            <p>Support for event listeners available beginning Winter '22.</p>
            <p style="margin-bottom:0;">Support for actionable elements available beginning Spring '22.</p>
          </td>

        </tr>
      </tbody>
    </table>

Make note of the following processes and best practices when configuring sequential actions:

- When there is an error executing an action, the action queue fails and subsequent actions aren't executed.
- If an action triggers sequential custom or pubsub events, and each of their event listeners trigger their own sequential actions, if an action fails within a sequence, it doesn't prevent the next sequence of actions in the next event listener from executing.
- Any action that navigates away from the Flexcard should be the last in the queue or stop any further actions.
- For any action, such as a data or update datasource action, that must wait for a response, the actions in the queue will wait until it's resolved before executing the next action. As needed, enable **Show Spinner** to block users from interacting with the Flexcard until that action completes.
- In a Data action, save the response in **Response Node** to use it in a subsequent action.

- **[Trigger Sequential Actions on an Actionable Element on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_sequential_actions_on_an_actionable_element_on_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable an element to execute sequential actions from a Flexcard. When an element has multiple actions, the first action fires, completes, and triggers the next action in the sequence. You can use the response from the previous action to perform subsequent actions. Enable sequential actions on clickable display and input elements such as Action, Image, or Checkbox.
- **[Trigger Sequential Actions from an Event Listener on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_sequential_actions_from_an_event_listener_on_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable an event listener to execute multiple actions sequentially on a Flexcard. When an event listener has multiple actions, the first action fires, completes, and triggers the next action in the sequence. You can use the response from the previous action to perform subsequent actions. For example, create an event listener that updates to the value of a data field with a Set Values action, then passes the updated value to an Omniscript with an Update Omniscript action.