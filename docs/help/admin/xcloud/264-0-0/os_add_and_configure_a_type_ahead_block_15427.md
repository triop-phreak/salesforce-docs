---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb91688eef5555ad794047eb9d9dbdc7525e384a084d8c7d7b464476d56bc776
title: Add a Type Ahead Block in an Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_and_configure_a_type_ahead_block_15427.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block_15427.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdfb30c64c1977c2d96fd5cd0750f8d2e41bb394e01ae9325a25bc89f6dbadb7
description: In edit blocks, suggest possible entries as a user types in a field, as an autosuggest or autocomplete.
products:
  - Omnistudio
release: "264"
---
# Add a Type Ahead Block in an Omniscript

In edit blocks, suggest possible entries as a user types in a field, as an autosuggest or autocomplete.

1. Add the **Type Ahead Block** element to the Omniscript canvas.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    If a Type Ahead Block exists in a Block element, only one Block element is permitted. Adding multiple nested Blocks results in errors.
2. Add an Action element into the Type Ahead Block to retrieve data or seed the Type Ahead Block with data.
    
    Type Ahead Blocks only support using a single action.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59368e66">
                    <p style="margin-bottom:0;">Supported Data Sources</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59368e72">
                    <p style="margin-bottom:0;">Description</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Supported Data Sources" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e66 ">
                    <p style="margin-bottom:0;">Data JSON</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e72 ">
                    <p style="margin-bottom:0;">Accesses an array of data present in the Omniscript's data JSON.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Supported Data Sources" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e66 ">
                    <p style="margin-bottom:0;">Omnistudio Data Mapper Extract Action</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e72 ">
                    <p style="margin-bottom:0;">Retrieves internal or external Salesforce data.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Supported Data Sources" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e66 ">
                    <p style="margin-bottom:0;">Google Maps Auto Complete</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e72 ">
                    <p style="margin-bottom:0;">Calls a Google Maps API to retrieve google maps data.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Supported Data Sources" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e66 ">
                    <p style="margin-bottom:0;">HTTP Action</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e72 ">
                    <p style="margin-bottom:0;">Retrieves external data.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Supported Data Sources" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e66 ">
                    <p style="margin-bottom:0;">Remote Action</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e72 ">
                    <p style="margin-bottom:0;">Retrieves data from an Apex class.</p>
                  </td>

                </tr>
              </tbody>
            </table>
3. Add input elements into the Type Ahead Block to map response data.
    
    To hide an element, such as an Id, from the user, prefill it with data from the TypeAhead using these steps:
    
    1. From the element properties panel, click **Edit as JSON**. The JSON definition of the element is displayed.
    2. Set the **hide** property's value to **true**.
    3. Check the box labeled **Available for Prefill When Hidden**.
4. Configure additional properties in the Edit Block to set a user's data access.
5. Add custom styling and behavior by overriding LWC Type Ahead Block components.
    
    The **LWC Component Override** field only overrides the Type Ahead Component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59368e233">
                    <p style="margin-bottom:0;">Type Ahead Block LWCs</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59368e239">
                    <p style="margin-bottom:0;">Description</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Type Ahead Block LWCs" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e233 ">
                    <p style="margin-bottom:0;">omniscriptTypeahead</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e239 ">
                    <p style="margin-bottom:0;">Overrides the Type Ahead component that lists the data results.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Type Ahead Block LWCs" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e233 ">
                    <p style="margin-bottom:0;">omniscriptTypeaheadBlock</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e239 ">
                    <p style="margin-bottom:0;">Overrides the Type Ahead Block component that embeds the Type Ahead
                      component.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Type Ahead Block LWCs" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e233 ">
                    <p style="margin-bottom:0;">progressBar</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e239 ">
                    <p style="margin-bottom:0;">LWC Type Ahead Blocks display a progress-bar when retrieving data results.
                      For information on customizing the progress-bar, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_base_omnistudio_lwc_readme_reference_58383.htm&amp;release=264.0.0&amp;type=5" title="View examples, and learn about available attributes, methods, and other functions from the ReadMes of each Base Omnistudio Lightning web component.">Base Omnistudio LWC ReadMe Reference</a>.</p>
                  </td>

                </tr>
              </tbody>
            </table>

- **[Use a Type Ahead Block with an Omnistudio Data Mapper](https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block_15427.htm&release=264.0.0&type=5)**  
    Retrieve an object record using a Type Ahead Block with a Data Mapper. For example, type a few letters of an account name in the Type Ahead Block. The Data Mapper finds account records with names containing those letters.
- **[Use Type Ahead Block With Data JSON](https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block_15427.htm&release=264.0.0&type=5)**  
    A Type Ahead Block can use a JSON node as its source instead of an Omnistudio Data Mapper, API, HTTP, or Remote action. This JSON node can store data from any action that outputs a list. The response from a Type Ahead Block that uses a JSON node is made client-side, eliminating the need to make server calls.
- **[Use Google Maps Autocomplete in Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block_15427.htm&release=264.0.0&type=5)**  
    Retrieve Google Maps data and display a location in the Type Ahead Block by using the Google Maps API.
- **[Make an HTTP Call from a Type Ahead Block](https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block_15427.htm&release=264.0.0&type=5)**  
    Retrieve data from a URL in your Type Ahead Block using an HTTP Action.

## Use a Type Ahead Block with an Omnistudio Data Mapper

Retrieve an object record using a Type Ahead Block with a Data Mapper. For example, type a few letters of an account name in the Type Ahead Block. The Data Mapper finds account records with names containing those letters.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note To prevent users’ type-ahead selections from propagating to other fields, make sure to map type-ahead data to individual elements. Create one Data Mapper for each Type Ahead Block, or put one Data Mapper inside a Block or Edit Block element and select **Copy elements** (**Enable Repeat** in the designer for a managed package).

Type Ahead Blocks usually use Name but can use another field. The following task steps use Name.

1. Create a Data Mapper Turbo Extract or a Data Mapper Extract with a filter of Name **LIKE** Key. If needed, add other filters.
2. Add a Step component to your Omniscript, or use the first Step.
3. [Add a Type Ahead Block](https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block_15427.htm&release=264.0.0&type=5 "In edit blocks, suggest possible entries as a user types in a field, as an autosuggest or autocomplete.") to the Step in your Omniscript.
4. In the Type Ahead Block Properties, set the **Typeahead Key** to Name.
5. Drag a Omnistudio Data Mapper Turbo or Omnistudio Data Mapper Extract element into the structure of the Type Ahead Block.
6. In the Data Mapper Action Properties, set the **Data Mapper Interface** to the name of the Data Mapper Turbo Extract or Extract you created.
7. To pass the Type Ahead Block input to the Data Mapper, in the Data Mapper Extract Action Properties, go to **Input Parameters**. Set one **Data Source** to the **Name** of the Type Ahead Block, for example TypeAhead1. Set the corresponding **Filter Value** to Key.
8. Set any other **Input Parameters** that the Data Mapper Extract requires for other filters.
9. For a Data Mapper Turbo Extract, make sure the **Response JSON Path** in the Omniscript’s Data Mapper Turbo Action matches the Data Mapper Turbo Extract's **Extract Output Path**.
10. If needed, add fields to the Type Ahead Block.
    
    To populate the fields, set the element names to match the Data Mapper Turbo Extract or Extract’s Output JSON Path fields.
    
    For more information on populating elements, see [Load Salesforce Data into an Omniscript Using an Omnistudio Data Mapper](https://help.salesforce.com/s/articleView?id=xcloud.os_load_salesforce_data_into_omniscript_using_dataraptor_21910.htm&release=264.0.0&type=5 "Add Salesforce data to your Omniscript using a Data Mapper Turbo Action or Data Mapper Extract Action.").
11. To populate subsequent Omniscript elements with data from the Type Ahead Block’s Data Mapper, use `%StepName:TypeAheadName-Block:DROutputField%`, for example `%Step1:TypeAhead1-Block:AnnualRevenue%`.

## Use Type Ahead Block With Data JSON

A Type Ahead Block can use a JSON node as its source instead of an Omnistudio Data Mapper, API, HTTP, or Remote action. This JSON node can store data from any action that outputs a list. The response from a Type Ahead Block that uses a JSON node is made client-side, eliminating the need to make server calls.

For example, suppose you want to use an Integration Procedure that [eliminates duplicates in the list](https://help.salesforce.com/s/articleView?id=xcloud.os_create_list_action_remove_duplicates_std.htm&release=264.0.0&type=5 "Advanced Merge matches nodes with different names or at different levels in incoming lists. For example, instead of using a primary key that exists in both lists, you can match records based on first and last name.") the Type Ahead Block displays. You can't add an Integration Procedure to the Type Ahead Block directly as you can do with a Data Mapper. However, you can save the response from the Integration Procedure Action to a JSON node that the Type Ahead Block can reference..

1. Use the **Send/Response Transformations** properties of the action with the source list to save the list to a root level JSON node.
    
    For example, the Integration Procedure that eliminates duplicates outputs a list named contactMerge. In the Integration Procedure Action that calls it, set the **Response JSON Path** to contactMerge and the **Response JSON Node** to the node the Type Ahead Block references, such as NoDupList.
2. In the Type Ahead Block, select **Use Data JSON**.
3. In the **Data JSON Path**, enter the name of a root level JSON node returned by the response of the action with the source list.
    
    Continuing the example of the Integration Procedure that eliminates duplicates, set the **Data JSON Path** to NoDupList.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    The Data JSON Path only accepts data at the root level of the JSON.
4. To return unfiltered results, select **Disable Data Filter** in the Type Ahead Block's properties.
    
    By default, user input is filtered using a `LIKE` match of the **Typeahead Key** field.
5. To make the Type Ahead Block behave like the Lookup element, select **Lookup Mode**.
    
    Instead of typing to return a set of values, users can select from a set of values. However, users can enter text using an Input Method Editor (IME) in the lookup mode.

## Use Google Maps Autocomplete in Omniscripts

Retrieve Google Maps data and display a location in the Type Ahead Block by using the Google Maps API.

Before you begin, you require a Google Maps API Key to use the Type Ahead Block's Google Maps functionality. See [Google](https://developers.google.com/maps/documentation/javascript/get-api-key).

1. [Add a Type Ahead Block](https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block_15427.htm&release=264.0.0&type=5 "In edit blocks, suggest possible entries as a user types in a field, as an autosuggest or autocomplete.") to your Omniscript.
2. In Type Ahead Block's **Field Label**, enter the text to display in the Google Maps search field.
3. Select **Enable Google Maps Autocomplete** to display the Google Maps Autocomplete section.
4. In the Google Maps API Key field, enter your Google Maps JavaScript API key.
    
    If you don't have a Google Maps JavaScript API Key, obtain one from [Google.](https://developers.google.com/maps/documentation/javascript/get-api-key)
5. If you want to hide the Google Map widget, select **Hide Map**.
6. Select a country in the Country Filter field.
7. To run a search and return a Google response, preview the Omniscript.
8. To view the response, open the Action Debugger.
    
    ![The Google Maps response node in an OmniScript's Action Debugger.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/lwc_typeahead_response.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    To map the returned Google address with Google Maps Autocomplete to a Salesforce custom address field, under Response, make sure Country and State are in the same format.
    
    Here are the available response nodes:
    
    Responses return unique sets of data based on the configuration.
    
    In addition to the default response nodes, this table shows response nodes that can also be available in the Google response. For detailed information on each response node, see [Google Geocoding API](https://developers.google.com/maps/documentation/geocoding/overview#Types) (Google documentation).
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59368e810">
                      <p style="margin-bottom:0;">Response Node</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59368e816">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">street_address</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A street address</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">route</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A named route, for example, I-5</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">intersection</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A major intersection</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">political</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A political entity</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">country</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A national political entity</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">geometry</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">An object that contains longitude and latitude</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">administrative_area_level_1</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A first-order civil entity below the country level, for example,
                        states</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">administrative_area_level_2</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A second-order civil entity, for example, counties</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">administrative_area_level_3</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A third-order civil entity</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">administrative_area_level_4</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A fourth-order civil entity</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">administrative_area_level_5</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A fifth-order civil entity</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">colloquial_area</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A common alternative name for the entity</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">locality</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">An incorporated city</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">sublocality</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A first-order civil entity below locality. The sublocality can
                        contain additional civil entities in nodes from sublocality_level_1
                        to sublocality_level_5</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">neighborhood</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A neighborhood</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">premise</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A location, for example, a building</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">subpremise</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A first-order entity below a location, for example, a building</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">postal_code</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A postal code</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">natural_feature</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">An important natural feature</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">airport</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">An airport</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">park</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A park name</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">point_of_interest</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">A point of interest, usually an important local entity, for
                        example, the Golden Gate Bridge</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e810 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">types</strong>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e816 ">
                      <p style="margin-bottom:0;">An array that contains the response's type, for example, San
                        Francisco is a type of locality</p>
                    </td>

                  </tr>
                </tbody>
              </table>
9. To map the data from a Google response node, add an element to the Type Ahead Block.
    
    Elements in the Type Ahead Block appear as a selectable Child Element in the Google Transformation section.
10. In the Google Transformations section, click **Add New Mapping**.
11. Select a child element and map it to a Google Response Node.
    
    Refer to the Action debugger's response, and map these additional nested data types by entering the correct notation in the Google Response Node field:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59368e1287">
                      <p style="margin-bottom:0;">Response Node</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59368e1293">
                      <p style="margin-bottom:0;">Data Type</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59368e1299">
                      <p style="margin-bottom:0;">Notation Example</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e1287 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">geometry</strong>
                      </p>
                    </td>

                    <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e1293 ">
                      <p style="margin-bottom:0;">Object</p>
                    </td>

                    <td data-label="Notation Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e1299 ">
                      <p style="margin-bottom:0;">
                        <kbd>geometry:location:lat</kbd>
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Response Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e1287 ">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">types</strong>
                      </p>
                    </td>

                    <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e1293 ">
                      <p style="margin-bottom:0;">Array</p>
                    </td>

                    <td data-label="Notation Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d59368e1299 ">
                      <p style="margin-bottom:0;">
                        <kbd>types|1</kbd>
                      </p>
                    </td>

                  </tr>
                </tbody>
              </table>
12. To view your mappings, save the Omniscript and run it in preview.

## Make an HTTP Call from a Type Ahead Block

Retrieve data from a URL in your Type Ahead Block using an HTTP Action.

1. Add a Type Ahead Block to your Omniscript.
2. Drag the HTTP action into the Type Ahead Block.
3. Configure your HTTP Action by entering your HTTP Path and your HTTP Method.
4. Add fields to your Type Ahead Block for the items that are being returned by the HTTP action.
5. To return unfiltered results select **Disable Data Filter** in the Type Ahead Block's properties.
    
    By default, user input is filtered against a LIKE match.