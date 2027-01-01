---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05f50625fb9354fe023057f8dd16e553f8fd05cc68bcef05b9f670800bfa07ae
title: Add and Configure a Type Ahead Block (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_and_configure_a_type_ahead_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4580150e882319a96cc7607d254cfa04e37d26e2dce6871e46f2940b19c0a93f
description: For the managed package runtime, configure how users can create and edit records in Edit Block.
products:
  - Omnistudio
release: "264"
---
# Add and Configure a Type Ahead Block (Managed Package)

For the managed package runtime, configure how users can create and edit records in Edit Block.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Add the **Type Ahead Block** element to the Omniscript canvas.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Place a Type Ahead Block directly inside a Block element only. Omniscript does not support nesting a Type Ahead Block inside a Block at depth 2 or deeper. The designer prevents this configuration, and the Type Ahead Block does not render even when added through JSON. A Block element that contains a Type Ahead Block supports only one Block element. Adding multiple nested Blocks causes errors.
2. Add an Action element into the Type Ahead Block to retrieve data or seed the Type Ahead Block with data. Type Ahead Blocks only support using a single action.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Prior to Vlocity Insurance and Health Spring '20, in an LWC Omniscript, if an action returns nested response data, you must trim the path in the **Response JSON Node** field. For example, if **Response JSON Path** is set to the nested node %data:years%, the **Response JSON Node** must be set to %years% or VlocityNoRootNode.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294920e95">Supported Data Sources</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294920e98">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294920e101">Type Ahead Example</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Supported Data Sources" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e95 ">
                  <p style="margin-bottom:0;">Data JSON</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e98 ">
                  <p style="margin-bottom:0;">Accesses an array of data present in the Omniscript's data
                    JSON.</p>
                </td>

                <td data-label="Type Ahead Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e101 ">
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_use_type_ahead_block_with_data_json.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, a Type Ahead Block can use a JSON node as its source instead of an Omnistudio Data Mapper, API, HTTP, or Remote action. This JSON node can store data from any action that outputs a list. The response from a Type Ahead Block that uses a JSON node is made client-side, eliminating the need to make server calls.">Use Type Ahead Block With Data JSON (Managed Package)</a>
                </td>

              </tr>
              <tr class="">
                <td data-label="Supported Data Sources" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e95 ">
                  <p style="margin-bottom:0;">Data Mapper Extract Action</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e98 ">
                  <p style="margin-bottom:0;">Retrieves internal or external Salesforce data from an Omnistudio
                    Data Mapper Extract.</p>
                </td>

                <td data-label="Type Ahead Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e101 ">
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_use_type_ahead_block_with_dataraptor.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, retrieve an object record using a Type Ahead Block with a Data Mapper. For example, type a few letters of an Account Name in the Type Ahead Block, and the Data Mapper finds the Account records with Names containing those letters.">Use Type Ahead Block with Omnistudio Data Mapper (Managed Package)</a>
                </td>

              </tr>
              <tr class="">
                <td data-label="Supported Data Sources" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e95 ">
                  <p style="margin-bottom:0;">Google Maps Auto Complete</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e98 ">
                  <p style="margin-bottom:0;">Calls a Google Maps API to retrieve Google Maps data.</p>
                </td>

                <td data-label="Type Ahead Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e101 ">
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_using_google_maps_autocomplete_with_omniscript.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, retrieve Google Maps data and display a location in the Type Ahead Block using the Google Maps API.">Using Google Maps Autocomplete with Omniscript (Managed Package)</a>
                </td>

              </tr>
              <tr class="">
                <td data-label="Supported Data Sources" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e95 ">
                  <p style="margin-bottom:0;">HTTP Action</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e98 ">
                  <p style="margin-bottom:0;">Retrieves external data.</p>
                </td>

                <td data-label="Type Ahead Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e101 ">
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_make_an_http_call_from_a_type_ahead_block.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, retrieve data from a URL in your Type Ahead Block using an HTTP Action.">Make an HTTP Call from a Type Ahead Block (Managed Package)</a>
                </td>

              </tr>
              <tr class="">
                <td data-label="Supported Data Sources" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e95 ">
                  <p style="margin-bottom:0;">Remote Action</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e98 ">
                  <p style="margin-bottom:0;">Retrieves data from an Apex class.</p>
                </td>

                <td data-label="Type Ahead Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e101 ">—</td>

              </tr>
            </tbody>
          </table>
3. Add Input elements into the Type Ahead Block to map response data.
    
    To hide an element, such as an Id, from the user, prefill it with data from the TypeAhead using these steps:
    
    1. From the element properties panel, click **Edit as JSON**. The JSON definition of the element is displayed.
    2. Set the **hide** property's value to **true**.
    3. Check the box labeled **Available for Prefill When Hidden**.
4. Configure additional properties in the Edit Block to set a user's data access. See [Type Ahead Block Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_type_ahead_block_properties.htm&release=264.0.0&type=5 "For the managed package runtime, this page contains information on Type Ahead Block properties.").
5. Beginning with Vlocity Insurance and Health Spring '20, Add custom styling and behavior by overriding LWC Type Ahead Block components. The **LWC Component Override** field only overrides the Type Ahead Component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294920e311">
                  <p style="margin-bottom:0;">Type Ahead Block LWCs</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294920e317">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Type Ahead Block LWCs" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e311 ">
                  <p style="margin-bottom:0;">omniscriptTypeahead</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e317 ">
                  <p style="margin-bottom:0;">Overrides the Type Ahead component that lists the data results.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type Ahead Block LWCs" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e311 ">
                  <p style="margin-bottom:0;">omniscriptTypeaheadBlock</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e317 ">
                  <p style="margin-bottom:0;">Overrides the Type Ahead Block component that embeds the Type Ahead
                    component.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type Ahead Block LWCs" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e311 ">
                  <p style="margin-bottom:0;">progressBar</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d294920e317 ">
                  <p style="margin-bottom:0;">LWC Type Ahead Blocks display a progress-bar when retrieving data
                    results. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_base_vlocity_lwc_readme_reference.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, view examples, and learn about available attributes, methods, and other functions from the ReadMes of each Base Vlocity Lightning web component.">Base Vlocity LWC ReadMe Reference (Managed Package)</a>.</p>
                </td>

              </tr>
            </tbody>
          </table>