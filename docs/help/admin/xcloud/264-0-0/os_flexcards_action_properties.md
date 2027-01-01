---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb6c7057fe13231097d7df387e686ee260a69e77091f9d4f0f954e5656fe5651
title: Flexcards Action Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_action_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 524b5ed6482126ff9ebafe911e36989a0b0e3666267c2019d07d686801848ce7
description: For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.
products:
  - Omnistudio
release: "264"
---
# Flexcards Action Properties (Managed Package)

For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See [Flexcards Actions Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_actions_reference.htm&release=264.0.0&type=5 "For the managed package runtime, select from multiple ways to execute an action from a Flexcard. Create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more."). See [Add Actions to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_action_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add up to six actions to a Flexcard to launch or update an Omniscript, navigate to a web page or application, display a flyout, fire an event, or update data field values. For example, add an action on an account Flexcard that when clicked, displays the contact information for the account.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

The Action element supports concatenated strings. Combine plain text and supported merge fields, such as {Parent.prodType} > {Name}, in these fields:

- Action > Label
- Card Action > Set Values > Value
- Event Action > Input Parameters > Value

## Common Action Type Properties

These properties are shared by all Action Types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e107">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e113">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e119">
              <p style="margin-bottom:0;">Reference</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Action Label</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">Enter a name to distinguish the action from other actions in a sequence. Visible within the Flexcard designer only</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Action Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">Select the type of action to execute.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_actions_reference.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, select from multiple ways to execute an action from a Flexcard. Create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.">Flexcards Actions Reference (Managed Package)</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Block Interactions While Waiting</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">Block users from interacting with the Flexcard until actions that require waiting for a response, such as a Data action, are resolved.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Conditions</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">Add a condition that must be met for the element to display.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Display As Button</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">Check to display the action as a button.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Element Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">The name of the element as seen on the canvas. Used to distinguish one element from another as you build your Flexcard in the designer. Is used only within the designer.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Enable Tracking</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">Enable click-based event tracking through OmniAnalytics. Track the UI Action event.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Hide Icon</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">Check to hide the icon and only show the label.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Icon</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">Enter the name of the icon, such as <kbd>utility:down,</kbd> or click into the field to search for an icon.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Label</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">Enter a visible label for the element.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Show Only Icon</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">Select to show an icon without a label.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e107 ">
              <p style="margin-bottom:0;">Variant</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e113 ">
              <p style="margin-bottom:0;">Select from predefined SLDS styles to change the appearance of the element.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e119 ">
              <p style="margin-bottom:0;">n/a</p>
            </td>

          </tr>
        </tbody>
      </table>

## Card Action

These properties are unique to the **Card** Action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e408">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e414">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e408 ">
              <p style="margin-bottom:0;">Selectable Field</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e414 ">
              <p style="margin-bottom:0;">Select a data field with a boolean (true or false) value, that when true, preselects the card record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e408 ">
              <p style="margin-bottom:0;">Selectable Mode</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e414 ">
              <p style="margin-bottom:0;">Select whether a user can select a <strong class="uicontrol">Single</strong> record or <strong class="uicontrol">Multiple</strong> records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e408 ">
              <p style="margin-bottom:0;">Selected Cards List Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e414 ">
              <p style="margin-bottom:0;">Enter the name of the array to add or remove selected cards from.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e408 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e414 ">
              <p style="margin-bottom:0;">Select the type of action to launch.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Card Action Types

This table lists descriptions for the available Card Action Types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e512">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e518">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e512 ">
              <p style="margin-bottom:0;">Reload</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e518 ">
              <p style="margin-bottom:0;">Reloads the Flexcard.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e512 ">
              <p style="margin-bottom:0;">Remove</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e518 ">
              <p style="margin-bottom:0;">Removes a card from the Flexcard component. For example, use for notifications and alerts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e512 ">
              <p style="margin-bottom:0;">Select Cards</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e518 ">
              <p style="margin-bottom:0;">Enables users to update an Omniscript from a list of selectable items on a Flexcard. When the user clicks a Select Cards action, it fires the <strong class="uicontrol">selectcards_</strong> event and the selected card is added or removed from an array.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e512 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e518 ">
              <p style="margin-bottom:0;">Updates field values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e512 ">
              <p style="margin-bottom:0;">Update Data Source</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e518 ">
              <p style="margin-bottom:0;">Changes the data source, or updates parameters of an existing data source.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Data Action

Call a data source from an action with the **Data** action type. See [Call a Data Source from an Action on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_call_a_data_source_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, trigger a data source from an action to get data from a server or post data to a server. When data is fetched from the server, the incoming data is appended to the data JSON in the card's record object or to a data node you name. If you choose to send the request without getting a response from the server, the data JSON does not update. To confirm your request is sent successfully, in Preview, view the requested data in the Action Debugger's response.").

These properties are unique to the **Data** Action. For properties specific to the selected **Data Source Type**, see [Flexcards Data Source Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_data_source_reference.htm&release=264.0.0&type=5 "For the managed package runtime, select from multiple data source types to retrieve data from a Salesforce object or an external database. Select a data source from the Setup panel in the Flexcard Designer, or when creating a Flexcard.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e658">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e664">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e658 ">
              <p style="margin-bottom:0;">Ignore Response</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e664 ">
              <p style="margin-bottom:0;">Enable when you don't need a response from the server, such as in a simple notification.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e658 ">
              <p style="margin-bottom:0;">Response Node</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e664 ">
              <p style="margin-bottom:0;">Specify where in the data JSON you want to save the returned data.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Event Action

These properties are unique to the **Event** Action. See [Trigger a Custom Event from an Action on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_a_custom_event_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, notify a Flexcard of an event occurring from an action on an element. Then execute an action based on the event. Custom Events are used to communicate between a child to its parent, whether it's between a child Flexcard and its parent, or between an element and the Flexcard it's on."). See [Trigger a Pubsub Event from an Action on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_a_pubsub_event_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, enable an action on a Flexcard to notify another component, such as another Flexcard on a page or application, of an event occurring. For example, update a list of products on one Flexcard from a filter on another Flexcard on the same page or application.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e743">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e749">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e743 ">
              <p style="margin-bottom:0;">Bubbles</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e749 ">
              <p style="margin-bottom:0;">Check to enable the event to bubble up through the DOM.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e743 ">
              <p style="margin-bottom:0;">Channel Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e749 ">
              <p style="margin-bottom:0;">Enter a channel name for the pubsub event.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e743 ">
              <p style="margin-bottom:0;">Composed</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e749 ">
              <p style="margin-bottom:0;">Check to enable the event to pass through the shadow boundary.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e743 ">
              <p style="margin-bottom:0;">Event Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e749 ">
              <p style="margin-bottom:0;">Enter the name of the custom event.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e743 ">
              <p style="margin-bottom:0;">Event Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e749 ">
              <p style="margin-bottom:0;">Select an event type.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e743 ">
              <p style="margin-bottom:0;">Input Parameters</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e749 ">
              <p style="margin-bottom:0;">Enter parameters to pass contextual data to the event as key/value pairs.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Flyout Action

These properties are unique to the **Flyout** Action. See [Launch a Flyout from an Action on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_a_flyout_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, create a flyout to display additional information when a user clicks an action on a Flexcard. For example, a Flexcard that displays Account information can display the Primary Contact's name and email address in a flyout.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e882">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e888">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e882 ">
              <p style="margin-bottom:0;">Attributes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e888 ">
              <p style="margin-bottom:0;">Set attributes available from the flyout's component. For example, if an Omniscript requires a ContextId be set, enter <kbd>ContextId</kbd> as <strong class="uicontrol">Key</strong> and <kbd>{recordId}</kbd> as <strong class="uicontrol">Value</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e882 ">
              <p style="margin-bottom:0;">Data Node</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e888 ">
              <p style="margin-bottom:0;">To pass parent data to the Child Flexcard, select a data node.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e882 ">
              <p style="margin-bottom:0;">Flyout Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e888 ">
              <p style="margin-bottom:0;">Select the type of component to display.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e882 ">
              <p style="margin-bottom:0;">Flyout</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e888 ">
              <p style="margin-bottom:0;">Select the component to display in the flyout.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e882 ">
              <p style="margin-bottom:0;">Layout Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e888 ">
              <p style="margin-bottom:0;">Select a theme for the flyout.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e882 ">
              <p style="margin-bottom:0;">Open Flyout In</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e888 ">
              <p style="margin-bottom:0;">Select the flyout's container type. When enabling a flyout as a clickable event
                on an element such as a Block or Menu element, this feature defaults to modal.
                In this case, the feature is disabled because popover positioning can't be
                controlled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e882 ">
              <p style="margin-bottom:0;">Preload Flyout Component</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e888 ">
              <p style="margin-bottom:0;">Enable the Flyout component to load before it's clicked. Preloading a flyout
                with an embedded component can cause visual anomalies, such as incorrect sizing
                of embedded components in the modal. Sizing problems can occur because the modal
                isn't visible yet. If you experience such problems, disable this property.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e882 ">
              <p style="margin-bottom:0;">Reset Component On Close</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e888 ">
              <p style="margin-bottom:0;">Resets the component to its on-load state when the flyout closes.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Navigate Action

These properties are unique to the **Navigate** Action. See [Navigate from a Flexcard with the Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_from_a_flexcard_with_the_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to an external web address, or within Lightning Experience, Lightning communities, or the Salesforce mobile app from a Navigate Action element on a Flexcard. For example, allow a user to navigate to a Policy record page by clicking an action element on a Flexcard that lists Account Policies."). See [PageReference Types](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/reference_page_reference_type).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e1068">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e1074">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e1080">
              <p style="margin-bottom:0;">Target</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Action Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">Enter the name of the action. </p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">App</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Api Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">Enter the API name of the app.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">App</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">App Target</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The app that you’re navigating to. Pass either the appId or appDeveloperName to the appTarget.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">App</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">App Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The standard or custom app available from the App Launcher.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">App</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Article Url</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The value of the urlName field on the target KnowledgeArticleVersion record. The urlName is the article's URL.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Knowledge Article</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Community Page Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The unique name of the Lightning community page. The value for name is the API Name value for a supported page.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Community Named Page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Component Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The Lightning component name in the format <kbd>namespace__componentName</kbd>.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Component</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Custom Tab Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The unique name of the custom tab.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Navigation Item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Input Parameters</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">Enter parameters to pass contextual data to the action as key/value pairs.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Component, Login, Navigation Item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Object API Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The API name of the standard or custom object. For custom objects that are part of a managed package, prefix the custom object with <kbd>ns__</kbd>, where <code>ns</code> is your org's namespace.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Open Target In</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">Select whether to open the target page in the current window or
                in a new tab or window.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">All</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Page Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The unique name of the page.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Named Page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Record Object API Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The API name of the record’s object.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Record</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">RecordId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">Enter the record Id of the record to navigate to.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">App</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Relationship Object API Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The API name of the object that defines the relationship.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Record Relationship</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Target Action</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">Enter a valid action name to call.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Login, Object, Record, Record Relationship</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Target ArticleType</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">Enter the API name of the article type.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Knowledge Article</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Target Id</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">Select a ContextId from the data source.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Record, Record Relationship</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Target Relationship</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The API name of the object’s relationship field.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Record Relationship</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">Target</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">Select the PageReference type.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">All</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1068 ">
              <p style="margin-bottom:0;">URL</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1074 ">
              <p style="margin-bottom:0;">The URL of the page you’re navigating to.</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1080 ">
              <p style="margin-bottom:0;">Web Page</p>
            </td>

          </tr>
        </tbody>
      </table>

## Omniscript Action

These properties are unique to the **Omniscript** Action. See [Launch an Omniscript from a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_an_omniscript_from_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, launch an Angular or LWC Omniscript from an Omniscript Action element on a Flexcard. For example, launch a form that updates Account information based on the account Id passed from the Flexcard to the Omniscript.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e1575">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e1581">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1575 ">
              <p style="margin-bottom:0;">Input Parameters</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1581 ">
              <p style="margin-bottom:0;">Enter parameters to pass contextual data to the action as key/value pairs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1575 ">
              <p style="margin-bottom:0;">Context ID</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1581 ">
              <p style="margin-bottom:0;">Select a data field to use as the ContextId, such as <kbd>{'AccountId'}</kbd>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1575 ">
              <p style="margin-bottom:0;">Layout Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1581 ">
              <p style="margin-bottom:0;">Select a theme for the layout.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1575 ">
              <p style="margin-bottom:0;">Omniscript</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1581 ">
              <p style="margin-bottom:0;">Select the Omniscript to launch.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1575 ">
              <p style="margin-bottom:0;">Open Target In</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1581 ">
              <p style="margin-bottom:0;">Select whether to open the target page in the current window or
                in a new tab or window.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1575 ">
              <p style="margin-bottom:0;">Visualforce Page</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1581 ">
              <p style="margin-bottom:0;">Override the default Visualforce Page that displays the Omniscript.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Update Omniscript Action

These properties are unique to the **Update Omniscript** Action. See [Update an Omniscript from a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_update_an_omniscript_from_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, create an action that updates an Omniscript's data JSON from the Flexcard embedded in the Omniscript. You can embed a Flexcard inside an Omniscript as a Custom LWC.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e1717">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e1723">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1717 ">
              <p style="margin-bottom:0;">Input Parameters</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1723 ">
              <p style="margin-bottom:0;">Enter the Omniscript data fields to update.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1717 ">
              <p style="margin-bottom:0;">Parent Node</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1723 ">
              <p style="margin-bottom:0;">Point to a specific data node in the Omniscript JSON to update. Select from the merge fields available from the data source or enter a data node manually.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Vlocity Action

These properties are unique to the **Vlocity Action**. See [Add a Vlocity Action to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_vlocity_action_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add a reusable action to a Flexcard with a Vlocity Action element. Vlocity Actions launch Omniscripts, components, web pages, or external applications.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e1796">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48140e1802">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1796 ">
              <p style="margin-bottom:0;">Context ID</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1802 ">
              <p style="margin-bottom:0;">Select a data field to use as the ContextId, such as <kbd>{'AccountId'}</kbd>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1796 ">
              <p style="margin-bottom:0;">Fetch Action Name From Datasource</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1802 ">
              <p style="margin-bottom:0;">Select the action name from a data source field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1796 ">
              <p style="margin-bottom:0;">Input Parameters</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1802 ">
              <p style="margin-bottom:0;">Enter parameters to pass contextual data to the action as key/value pairs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1796 ">
              <p style="margin-bottom:0;">Object</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1802 ">
              <p style="margin-bottom:0;">Select the sObject.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1796 ">
              <p style="margin-bottom:0;">Open Target In</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48140e1802 ">
              <p style="margin-bottom:0;">(Disabled by default) Opens the target in the current window or
                in a new tab or window.</p>
            </td>

          </tr>
        </tbody>
      </table>