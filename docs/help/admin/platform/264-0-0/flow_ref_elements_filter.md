---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65da0dcbe6630b9c6fd7c635b7276c815ace727e6416cbf05ad5e426965b3af8
title: Collection Filter Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6342d408de5ac8372ffc1b5ac3b63724f89ef52bdde054769aa9465791069672
description: Apply criteria to a collection, and then output a new collection that contains only the items that meet the criteria.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Collection Filter Element

Apply criteria to a collection, and then output a new collection that contains only the items that meet the criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.825311942959%">
          <col style="width:82.174688057041%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131258e65">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131258e68">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e65 ">
              <strong class="uicontrol">Collection</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e68 ">The collection variable that is filtered. This field accepts any collection
              variable within the same flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e65 ">
              <strong class="uicontrol">Condition Requirements</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e68 ">
              <p>Determines the logic that evaluates conditions.</p>
              <ul>
                <li>Choose <strong class="uicontrol">All Conditions Are Met</strong> to include values that meet
                  all the specified criteria.</li>
                <li>Choose <strong class="uicontrol">Any Condition Is Met</strong> to include values that meet
                  any of the specified criteria.</li>
                <li>Choose <strong class="uicontrol">Custom Condition Logic Is Met</strong> to include values
                  that meet the logic entered in <strong class="uicontrol">Condition Logic</strong>.</li>
                <li>Choose <strong class="uicontrol">Formula Evaluates to True</strong> to include values where
                  <strong class="uicontrol">Formula</strong> is true for that value.
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e65 ">
              <strong class="uicontrol">Condition Logic</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e68 ">Only appears if <strong class="uicontrol">Condition Requirements</strong> is set to
              <strong class="uicontrol">Custom Condition Logic Is Met</strong>. Enter logic such as
              <kbd>1 AND (2 OR 3)</kbd>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e65 ">
              <strong class="uicontrol">Formula</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e68 ">Only appears if <strong class="uicontrol">Condition Requirements</strong> is set to
              <strong class="uicontrol">Formula Evaluates to True</strong>. Enter a formula that can evaluate
              to TRUE or FALSE, such as <kbd>{!currentItemFromSourceCollection.Id} ==
                {!varContactID}</kbd>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e65 ">
              <strong class="uicontrol">Field</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e68 ">The field evaluated by this condition. Doesn’t appear if <strong class="uicontrol">Condition
                Requirements</strong> is set to <strong class="uicontrol">Formula Evaluates to
                True</strong>.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e65 ">
              <strong class="uicontrol">Operator</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e68 ">The available operators depend on the data type of the selected
              <strong class="uicontrol">Field</strong>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e65 ">
              <strong class="uicontrol">Value</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131258e68 ">
              <p><strong class="uicontrol">Field</strong> and <strong class="uicontrol">Value</strong> in the same row must
                have compatible data types.</p>
              <p style="margin-bottom:0;">Options: </p>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

You can filter any collection found in Flow Builder, including collection variables that contain single values, collection variables that contain records, and Apex-defined collection variables.

Collection Filter outputs a collection with the filtered results and doesn’t change the contents of the source collection. The output collection is null until its corresponding Collection Filter runs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note The output collection variable is named after the Collection Filter element's API name.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

- For example, if a Collection Filter element is named FilterLeads, its output collection is called Leads from FilterLeads.
- The Collection Filter element also creates a single variable called CurrentItem\_FilterLeads. It acts as a loop variable for the Collection Filter element's input collection.
- You can reference the single variable in a formula resource. For example, you can create a Filter element formula condition where you set condition requirements to Formula Evaluates to True: AND({!CurrentItem\_FilterLeads.LastViewedDate} < {!$Flow.CurrentDateTime}, {!CurrentItem\_FilterLeads.IsConverted})

If you filter your collection with a formula, the formula must evaluate to a boolean (true or false) value. For more formula considerations, see [Flow Formula Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_formulas.htm&release=264.0.0&type=5 "When you use a formula in a flow, such as in a formula resource, entry condition, collection filter, or screen input validation, understand how formulas behave.") in Salesforce Help.

If you delete a Collection Filter element, the CurrentItem\_FilterLeads variable remains in the flow. You can safely delete this single record variable after you remove the collection filter element.

## Considerations for Defining Filter Criteria

- When you define multiple filter criteria, the filter logic usually defaults to AND. But if multiple filters have the same field selected and use the equals operator, the filters are combined with OR.
    
    For example, your filters check whether a case Type equals Problem, Type equals Feature Request, and Escalated equals true. At run time, the filters are combined to be `Type = (Problem OR Feature Request) AND Escalated = true`.
- The available filter operators depend on the data type of the selected fields. For details, see [Flow Operators in Data Elements and Record Choice Sets](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators_filter.htm&release=264.0.0&type=5 "Filter conditions narrow the scope of records that the flow operates on. For example, use filter conditions to update only the contacts that are associated with the Acme Wireless account. When you add an Update Records element, use filter conditions to narrow the scope to just the contacts whose parent account is Acme Wireless. The In and Not In operators are available only in Create Records, Get Records, and Update Records elements.").

#### See Also

- [Flow Formula Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_formulas.htm&release=264.0.0&type=5 "When you use a formula in a flow, such as in a formula resource, entry condition, collection filter, or screen input validation, understand how formulas behave.")
- [Flow Operators in Data Elements and Record Choice Sets](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators_filter.htm&release=264.0.0&type=5 "Filter conditions narrow the scope of records that the flow operates on. For example, use filter conditions to update only the contacts that are associated with the Acme Wireless account. When you add an Update Records element, use filter conditions to narrow the scope to just the contacts whose parent account is Acme Wireless. The In and Not In operators are available only in Create Records, Get Records, and Update Records elements.")
- [Creating Flow Formulas with Flow Formula Builder](https://help.salesforce.com/s/articleView?id=platform.flow_formula_builder.htm&release=264.0.0&type=5 "You can use Flow Formula Builder to build an expression in Formula-type resources or in the Collection Filter or Start elements of a record-triggered flow. To build your expression, select from a list of functions and operators. To catch errors as you work, check the formula syntax for each expression.")