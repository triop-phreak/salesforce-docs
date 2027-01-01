---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11c53dc6037a15440eaf5b859b1636906b16ce3ff6d451d60f977b8fc81c1cd6
title: Collection Filter Criteria Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_resources_collection_filter_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_collection_filter_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf0945be2eae8faaf526da88788fb22edd63a9ad64cf3f317feae076d15ab4fa
description: Sort a collection and return only the items that meet your criteria, without building a Loop element.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Collection Filter Criteria Resource

Sort a collection and return only the items that meet your criteria, without building a Loop element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

 
| Field | Description |
| --- | --- |
| **API Name** | The requirement for uniqueness applies only to elements within the current flow. Two elements can have the same API name, provided they're used in different flows. An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| **Description** | Helps you differentiate this resource from other resources. |
| **Data Source** | The collection that contains the items to sort and filter, such as the record collection from a Get Records element or an Apex-defined collection. |

## Sort Conditions

Optionally add at least one sort condition. The flow applies sort conditions in the order that they appear. To add a sort condition, click **Add Condition**. To change the order of sort conditions, drag them. If you don't select any sort conditions, the resource uses the current ordering of the selected Data Source.

 
| Field | Description |
| --- | --- |
| **Sort By** | The field that the items are sorted by. In hierarchical data, such as an Apex-defined data type, you can select a field from a child relationship up to 5 levels deep. |
| **Sort Order** | Sorts the items in ascending or descending order. |

## Filter Conditions

Optionally, add conditions to include only the items that meet those conditions. To nest conditions with their own logic, click **Add Group**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96640e205">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96640e208">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96640e205 ">
              <strong class="uicontrol">Condition Requirements</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96640e208 ">
              <p>Determines the logic that evaluates conditions.</p>
              <ul>
                <li>Choose <strong class="uicontrol">All Conditions Are Met</strong> to include items that
                  meet all the specified criteria.</li>

                <li>Choose <strong class="uicontrol">Any Condition Is Met</strong> to include items that meet
                  any of the specified criteria.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96640e205 ">
              <strong class="uicontrol">Resource</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96640e208 ">The field that this condition evaluates.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96640e205 ">
              <strong class="uicontrol">Operator</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96640e208 ">The available operators depend on the data type of the selected
              <strong class="uicontrol">Resource</strong>. For details, see <a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators_filter.htm&amp;release=264.0.0&amp;type=5" title="Filter conditions narrow the scope of records that the flow operates on. For example, use filter conditions to update only the contacts that are associated with the Acme Wireless account. When you add an Update Records element, use filter conditions to narrow the scope to just the contacts whose parent account is Acme Wireless. The In and Not In operators are available only in Create Records, Get Records, and Update Records elements.">Flow Operators in Data Elements and Record Choice Sets</a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96640e205 ">
              <strong class="uicontrol">Value</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96640e208 "><strong class="uicontrol">Resource</strong> and <strong class="uicontrol">Value</strong> in the same
              row must have compatible data types.</td>

          </tr>
        </tbody>
      </table>

## Usage

Use Collection Filter Criteria in autolaunched flows and screen flows to get the items that you need from a collection in a single declarative step. This resource is an alternative to chaining Loop, Decision, and Assignment elements, which helps you avoid flow performance problems such as CPU time limit errors.

When a flow uses a Collection Filter Criteria resource, it returns all matching items from the data source, sorted as specified. To store the results, add an Assignment element. Set a collection variable of the same data type as the data source. Select the **Equals** operator, and set the value to the Collection Filter Criteria resource.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Collection Filter Criteria is a resource, not an element. To filter or sort a collection with an element on the canvas, use the [Collection Filter](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_filter.htm&release=264.0.0&type=5 "Apply criteria to a collection, and then output a new collection that contains only the items that meet the criteria.") or [Collection Sort](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_sort.htm&release=264.0.0&type=5 "Reorder the items within a collection and optionally limit the number of items that remain in the collection after the sort.") element.

#### See Also

- [Retrieve Filtered Records from a Collection Without a Loop](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_collection_filter_criteria.htm&release=264.0.0&type=5 "Use Collection Filter Criteria to retrieve closed-won opportunities from a collection. Sort them by amount, then save them to a variable without building a Loop element.")
- [Collection Filter Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_filter.htm&release=264.0.0&type=5 "Apply criteria to a collection, and then output a new collection that contains only the items that meet the criteria.")
- [Collection Sort Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_sort.htm&release=264.0.0&type=5 "Reorder the items within a collection and optionally limit the number of items that remain in the collection after the sort.")
- [Assignment Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_assignment.htm&release=264.0.0&type=5 "Set values in variables, including collection variables, record variables, record collection variables, and global variables.")
- [Considerations for the Apex-Defined Data Type](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_apex_data_type.htm&release=264.0.0&type=5 "Understand these considerations when you’re building flows that include an Apex-defined data type.")
- [Flow Resources](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources.htm&release=264.0.0&type=5 "Each resource represents a value that you can reference throughout the flow.")