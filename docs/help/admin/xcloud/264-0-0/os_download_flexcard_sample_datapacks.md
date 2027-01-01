---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 433fe71ec869fba28da2180f629cf4665ec62fff9a907f1a77ff647906f5fc5a
title: Download Flexcard Sample Data Packs (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_download_flexcard_sample_datapacks.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_download_flexcard_sample_datapacks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b577816c18962502bc3ea877b1e17c877547185f74ebf50b3bc0cf875931ac6
description: For the managed package runtime, download sample Flexcard data packs with configured Flexcard elements and settings to import into your org. For example, download a Flexcard data pack that displays how to pass data from a parent Flexcard to a child Flexcard.
products:
  - Omnistudio
release: "264"
---
# Download Flexcard Sample Data Packs (Managed Package)

For the managed package runtime, download sample Flexcard data packs with configured Flexcard elements and settings to import into your org. For example, download a Flexcard data pack that displays how to pass data from a parent Flexcard to a child Flexcard.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d155267e44">
            <p style="margin-bottom:0;">Required Versions</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e44 ">
            <p style="margin-bottom:0;">Available beginning with Insurance and Health Summer '20.</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d155267e76">
            <p style="margin-bottom:0;">Feature</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d155267e82">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e76 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_a_custom_event_from_an_action_on_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, notify a Flexcard of an event occurring from an action on an element. Then execute an action based on the event. Custom Events are used to communicate between a child to its parent, whether it's between a child Flexcard and its parent, or between an element and the Flexcard it's on.">Custom Event Action</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e82 ">
            <p style="margin-bottom:0;">A Flexcard with an <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_event_listener_to_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, add an event listener that listens for an event fired from a component and performs an action in response. With a Pubsub Event, listen for an event from another component, such as another Flexcard on the same Lightning page. With a Custom event, listen for an event fired from a child Flexcard or from an element on the card.">Event Listener</a> that listens for a Custom Event
              from its embedded <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcard_inside_another_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, embed a reusable Flexcard as a child inside another Flexcard. The child Flexcard can have its own data source. Or, the parent can override the child's data source with its own data source. The parent can also pass specific data to the child, such as its recordId to use as the child's contextId.">child Flexcard</a>. The child Flexcard's Custom
              Event action updates a data field value on the parent when clicked.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e76 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcard_inside_another_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, embed a reusable Flexcard as a child inside another Flexcard. The child Flexcard can have its own data source. Or, the parent can override the child's data source with its own data source. The parent can also pass specific data to the child, such as its recordId to use as the child's contextId.">Pass Data to a Child Flexcard</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e82 ">
            <p style="margin-bottom:0;">Embed a reusable Flexcard as a child inside the state of a parent Flexcard
              and pass data from the parent to the child.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e76 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_datatable_to_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, add the Datatable element in Flexcard Designer.">Datatable</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e82 ">
            <p style="margin-bottom:0;">A Flexcard that displays a grouped, searchable, and sortable Datatable
              element.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e76 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_event_listener_to_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, add an event listener that listens for an event fired from a component and performs an action in response. With a Pubsub Event, listen for an event from another component, such as another Flexcard on the same Lightning page. With a Custom event, listen for an event fired from a child Flexcard or from an element on the card.">Event Listener</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e82 ">
            <p style="margin-bottom:0;">Add an event listener that listens for an event and executes an action in
              response.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e76 ">

          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e82 ">
            <p style="margin-bottom:0;">An LWC Omniscript that passes data to embedded Flexcards in three ways: by
              passing an object node with a data set; by passing the recordId; and by
              passing a Parent object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e76 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_a_pubsub_event_from_an_action_on_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, enable an action on a Flexcard to notify another component, such as another Flexcard on a page or application, of an event occurring. For example, update a list of products on one Flexcard from a filter on another Flexcard on the same page or application.">Pubsub Event Action</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e82 ">
            <p style="margin-bottom:0;">A Flexcard with three action elements that trigger events that update data
              field values.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e76 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_actions_with_the_toggle_element_on_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, trigger an action when a user clicks a toggle element on a Flexcard. Let a user pick between two states, enable or disable an option, or select multiple options. When a user selects the element, its value is sent as a parameter to the action as true or false, or a comma-separated list of user-selected options with the {element.value} merge field.">Toggle Element</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e82 ">
            <p style="margin-bottom:0;">A Flexcard displaying all Toggle element types, with <strong class="uicontrol">Update Data
                Source</strong> enabled on two elements and a <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_action_to_update_field_values_on_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, with a Card Action, create an action that updates specific field values on a Flexcard. For example, allow your customer service reps to update the status of a case to closed when the case is resolved.">Set Values Card Action</a> configured on one
              element.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e76 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_update_an_omniscript_from_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, create an action that updates an Omniscript's data JSON from the Flexcard embedded in the Omniscript. You can embed a Flexcard inside an Omniscript as a Custom LWC.">Update Omniscript Action</a>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155267e82 ">
            <p style="margin-bottom:0;">Prefill an Omniscript when a user clicks an Update Omniscript action from a
              Flexcard embedded in the Omniscript. Includes the Flexcard and the
              Omniscript.</p>
          </td>

        </tr>
      </tbody>
    </table>