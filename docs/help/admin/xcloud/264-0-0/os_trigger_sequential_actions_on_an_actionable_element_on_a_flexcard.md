---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0385b8e06317ff477a92162158289b7db28b64fd84768251f7ccea9a20d3a67c
title: Trigger Sequential Actions on an Actionable Element on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_trigger_sequential_actions_on_an_actionable_element_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_sequential_actions_on_an_actionable_element_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 853148c2ffabc51843691e730ffb4ea7730ec087fa7f07048affe8e46aff4883
description: For the managed package runtime, enable an element to execute sequential actions from a Flexcard. When an element has multiple actions, the first action fires, completes, and triggers the next action in the sequence. You can use the response from the previous action to perform subsequent actions. Enable sequential actions on clickable display and input elements such as Action, Image, or Checkbox.
products:
  - Omnistudio
release: "264"
---
# Trigger Sequential Actions on an Actionable Element on a Flexcard (Managed Package)

For the managed package runtime, enable an element to execute sequential actions from a Flexcard. When an element has multiple actions, the first action fires, completes, and triggers the next action in the sequence. You can use the response from the previous action to perform subsequent actions. Enable sequential actions on clickable display and input elements such as Action, Image, or Checkbox.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For example, configure an actionable element to update a data value with the Set Values action, update an Omniscript with the new value from an Update Omniscript action, and then navigate to a record page with the Navigate action.

See [Flexcards Sequential Actions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_sequential_actions.htm&release=264.0.0&type=5 "For the managed package runtime, enable an element or an event listener to execute sequential actions on a Flexcard. When there are multiple actions, the first action fires, completes, and then triggers the next action. You can use the response from the previous action to perform subsequent actions.") for notable sequential action processes and best practices.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126269e59">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d126269e59 ">
              <p style="margin-bottom:0;">Available beginning Spring '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open a Flexcard from the Flexcards home tab. Or, create a Flexcard. See [Create a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure basic settings and data source options when creating a Flexcard in the Flexcard Designer. After creating a Flexcard you can update additional options and start building your user experience.").
2. Drag a clickable element, such as an Action or Image element, from the Build or Inputs panel onto the canvas, and navigate to the Properties panel.
3. If your element is not an Action element, to open the Action Properties modal, click **\+ Add Action**.
4. (Optional) To block users from interacting with the Flexcard until actions that require waiting for a response, such as a Data action, are resolved, enter true in **Show Spinner**. Or enter a merge field whose value is true, such as {requireResponse}. The user sees a spinner image and a dimmed page while waiting. Default is false.
5. Select the right arrow next to the action label to display the properties to configure.
6. In **Action Label**, enter a name to distinguish the action from other actions in a sequence. Visible within the Flexcard designer only.
7. In **Action Type**, select the type of action to execute. See [Flexcards Actions Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_actions_reference.htm&release=264.0.0&type=5 "For the managed package runtime, select from multiple ways to execute an action from a Flexcard. Create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").
8. To configure other properties based on the selected **Action Type**, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").
9. To add one or more actions to execute after the previously one, for each additional action, click **\+ Add New** next to the **Actions** label. Follow steps 5-8.
10. (Optional) To rearrange the action sequence, click then drag an action up or down. Actions execute top to bottom.
11. If applicable, click **Save** to close the Action Properties modal after all actions are created.