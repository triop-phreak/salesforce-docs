---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a7f9581b816bbba34c226d96c34854e8eb21038c1c3b43bd46141bc1cd544cb
title: Flexcard Card Actions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcard_card_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_card_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd5aecf43d7e1b8bf312820803d0426fdd476011234859349fc157c0cbd3d338
description: For the managed package runtime, the Flexcard Card action type enables you to trigger actions specific to a record item on a Flexcard or the Flexcard itself.
products:
  - Omnistudio
release: "264"
---
# Flexcard Card Actions (Managed Package)

For the managed package runtime, the Flexcard Card action type enables you to trigger actions specific to a record item on a Flexcard or the Flexcard itself.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198831e47">
            <p style="margin-bottom:0;">Card Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198831e53">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198831e59">
            <p style="margin-bottom:0;">Reference</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Card Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e47 ">
            <p style="margin-bottom:0;">Append Record</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e53 ">
            <p style="margin-bottom:0;">Adds additional data to the end of a record.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Card Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e47 ">
            <p style="margin-bottom:0;">Reload</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e53 ">
            <p style="margin-bottom:0;">Reloads the Flexcard.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Card Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e47 ">
            <p style="margin-bottom:0;">Remove</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e53 ">
            <p style="margin-bottom:0;">Removes a record from a list of records coming from the Flexcard's datasource.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Card Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e47 ">
            <p style="margin-bottom:0;">Select Cards</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e53 ">
            <p style="margin-bottom:0;">Updates an Omniscript based on a user selected card.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Card Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e47 ">
            <p style="margin-bottom:0;">Set Values</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e53 ">
            <p style="margin-bottom:0;">Updates the value of a data field.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Card Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e47 ">
            <p style="margin-bottom:0;">Update Datasource</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e53 ">
            <p style="margin-bottom:0;">Updates the Flexcard's datasource.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d198831e59 ">

          </td>

        </tr>
      </tbody>
    </table>

- **[Select One Child Across Multiple Parents on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_select_one_child_across_multiple_parents_on_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to only select one child card from all child cards across multiple parents with the Select Cards action and the `resetselectedcards` event. Users can reset just the child cards across multiple parents, or reset all child cards and selectable parent cards as well.
- **[Add an Action to Update Field Values on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_action_to_update_field_values_on_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, with a Card Action, create an action that updates specific field values on a Flexcard. For example, allow your customer service reps to update the status of a case to closed when the case is resolved.
- **[Add a Reload Action to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_reload_action_to_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, with a Card Action, create an action that reloads a Flexcard. For example, create a FLexCard that listens for an event from another Flexcard and reloads itself when the event is fired.
- **[Add a Remove Card Action to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_remove_card_action_to_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, remove a specific record on a Flexcard or remove the entire Flexcard with a remove card action. The data record is only removed from the Flexcard and not from the database it's pulled from. The Flexcard is only removed from the page it's viewed from, and not permanently deleted.
- **[Let Users Update an Omniscript by Selecting Records on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_select_items_on_a_flexcard_to_update_an_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, let users select records in a list on a Flexcard by using the Select Cards action. For example, users can add and remove multiple shopping cart items, or select and deselect one or more cases from a list. When users click a Select Cards action, the selectcards\_{listname} event fires and the selected record is added to a list whose name you can define. The Omniscript's data JSON is updated with the list of selected records.
- **[Update a Data Source from an Action on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_update_a_data_source_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, with a Card Action, create an action that changes the data source, or updates parameters of an existing data source. For example, create an action that updates the pagination limits on a list of returned records.
- **[Append a Record from an Action on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_append_a_record_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, reduce the time to render a large list of records using the Append Record action. Instead of using the Update Datasource action to update a record, which renders the whole card again, use Append Record to add additional data tp the end of the record.