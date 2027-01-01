---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdc97eb42e17d80768d4657eab5bd7f2e66354295d19a3d9e470f2191f3d6617
title: Fire an Event to Automatically Close a Flyout Modal (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_fire_an_event_to_automatically_close_a_flyout_modal.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_fire_an_event_to_automatically_close_a_flyout_modal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7aa3c21a8a9b16cd4f23c734b5f9baa81253bb08c50b27d28d584e8a4c170193
description: For the managed package runtime, enable a flyout modal to close after a task is complete. For example, close a modal after a user updates an Omniscript from a flyout.
products:
  - Omnistudio
release: "264"
---
# Fire an Event to Automatically Close a Flyout Modal (Managed Package)

For the managed package runtime, enable a flyout modal to close after a task is complete. For example, close a modal after a user updates an Omniscript from a flyout.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65628e46">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d65628e46 ">
              <p style="margin-bottom:0;">Available beginning Spring '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open or create a Flexcard that displays the flyout. See [Create a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure basic settings and data source options when creating a Flexcard in the Flexcard Designer. After creating a Flexcard you can update additional options and start building your user experience.").
2. Drag an action (or actionable element such as a Block) onto the canvas and select Flyout as the **Action Type**.
3. From the **Flyout Type** dropdown, select the type of content to display in the modal.
4. Click into **Flyout** and select from the list of active child Flexcards, Custom LWCs or Omniscripts to display in your modal.
5. Select Modal or Popover from the **Open Flyout In** dropdown.
6. In **Channel Name**, update the name to any alphanumeric name. Default is close\_modal. **Channel Name** supports data merge fields, such as {Name}, and the context variables `{recordId}` and `{Session.var}`. See [Flexcards Context Variables (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables.htm&release=264.0.0&type=5 "For the managed package runtime, global and local context variables are available to a Flexcard to provide context to data sources, actions, and other components. All variables are case sensitive.").
7. To configure other flyout action properties, see [Launch a Flyout from an Action on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_a_flyout_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, create a flyout to display additional information when a user clicks an action on a Flexcard. For example, a Flexcard that displays Account information can display the Primary Contact's name and email address in a flyout.").
8. Open or create the Flexcard that you want to display inside the flyout.
9. To add the event that auto closes the modal, add an action from an actionable element (such as an Action or Block) or from an event listener on the Flexcard. To add an event listener, see [Add an Event Listener to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_event_listener_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add an event listener that listens for an event fired from a component and performs an action in response. With a Pubsub Event, listen for an event from another component, such as another Flexcard on the same Lightning page. With a Custom event, listen for an event fired from a child Flexcard or from an element on the card.").
10. Select Event as the **Action Type** and Pubsub as the **Event Type**.
11. In **Channel Name**, enter the registered channel name from the flyout. See step 6.
12. In **Event Name**, enter close.