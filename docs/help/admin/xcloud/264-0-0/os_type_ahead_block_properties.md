---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a0fa9965cc759d7fde806264f7396a690dcb79eeb3f0f1c2146f5d415c02af7
title: Type Ahead Block Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_type_ahead_block_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_type_ahead_block_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52c9abb394589c0f3f19a189f97d7ebfffeca24c01deb3a5c8e89987a356d730
description: For the managed package runtime, this page contains information on Type Ahead Block properties.
products:
  - Omnistudio
release: "264"
---
# Type Ahead Block Properties (Managed Package)

For the managed package runtime, this page contains information on Type Ahead Block properties.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251064e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251064e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e46 "> Type Ahead Key </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e52 ">
            <p style="margin-bottom:0;">Where to apply the data returned by the action. To invoke JavaScript for parsing, set <strong class="uicontrol">Data Process Function</strong>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e46 "> Edit Mode </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e52 ">
            <p style="margin-bottom:0;">Check to display the fields in the Type Ahead Block automatically. If Edit Mode is not checked, users can click the edit button to display fields. Displaying the field enables users to enter information into the fields without using type-ahead.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e46 "> Google Map Api Key </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e52 ">
            <p style="margin-bottom:0;">Enter a Google Maps API Key.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e46 "> New Item Label </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e52 ">
            <p style="margin-bottom:0;">Permits users to add a new entry when using the Type Ahead Block. By default, users can only choose from the list of values.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e46 "> Hide Edit Button </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e52 ">
            <p style="margin-bottom:0;">Prevents the Edit button from displaying. If Edit Mode is checked, the Type Ahead Block fields still display to the user.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e46 "> Hide Map </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e52 ">
            <p style="margin-bottom:0;">Hides the Google Maps widget in the Omniscript.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e46 "> Google Response Node </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e52 ">
            <p style="margin-bottom:0;">The name of the google response node. Preview the Omniscript to run the Google search and view all the available response nodes in the action debugger.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e46 ">Minimum Length</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251064e52 ">Sets the minimum number of characters to enter. This isn't the minimum
            number of characters to type before the query runs. </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Common Omniscript Element Properties Definitions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions.htm&release=264.0.0&type=5 "For the managed package runtime, each element also includes an extensible Property set that's specific to the type of element. Use the Properties pane on the Designer to edit these properties. Some common element properties aren’t available in certain elements.")
- [Add and Configure a Type Ahead Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block.htm&release=264.0.0&type=5 "For the managed package runtime, configure how users can create and edit records in Edit Block.")
- [Make an HTTP Call from a Type Ahead Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_make_an_http_call_from_a_type_ahead_block.htm&release=264.0.0&type=5 "For the managed package runtime, retrieve data from a URL in your Type Ahead Block using an HTTP Action.")
- [Use Type Ahead Block With Data JSON (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_use_type_ahead_block_with_data_json.htm&release=264.0.0&type=5 "For the managed package runtime, a Type Ahead Block can use a JSON node as its source instead of an Omnistudio Data Mapper, API, HTTP, or Remote action. This JSON node can store data from any action that outputs a list. The response from a Type Ahead Block that uses a JSON node is made client-side, eliminating the need to make server calls.")
- [Use Type Ahead Block with Omnistudio Data Mapper (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_use_type_ahead_block_with_dataraptor.htm&release=264.0.0&type=5 "For the managed package runtime, retrieve an object record using a Type Ahead Block with a Data Mapper. For example, type a few letters of an Account Name in the Type Ahead Block, and the Data Mapper finds the Account records with Names containing those letters.")
- [Type Ahead Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_type_ahead_block.htm&release=264.0.0&type=5 "For the managed package runtime, display a list of results when a user begins typing in an input field by using the Type Ahead Block. When a user selects a record, the Type Ahead Block can retrieve additional information related to the record. For example, a Type Ahead Block can be used with an Omnistudio Data Mapper to list Accounts in the results.")