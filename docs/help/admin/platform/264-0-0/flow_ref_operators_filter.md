---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f406d18650d3ee57e83543ef248edb9881aca6b4f2bd0fa2cb7b4de6ea848f14
title: Flow Operators in Data Elements and Record Choice Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_operators_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41edfa7748d826407b6737e3a84f83ba46663136c0dfc7f41b89abf5e875c6e7
description: Filter conditions narrow the scope of records that the flow operates on. For example, use filter conditions to update only the contacts that are associated with the Acme Wireless account. When you add an Update Records element, use filter conditions to narrow the scope to just the contacts whose parent account is Acme Wireless. The In and Not In operators are available only in Create Records, Get Records, and Update Records elements.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Operators in Data Elements and Record Choice Sets

Filter conditions narrow the scope of records that the flow operates on. For example, use filter conditions to update only the contacts that are associated with the Acme Wireless account. When you add an Update Records element, use filter conditions to narrow the scope to just the contacts whose parent account is Acme Wireless. The In and Not In operators are available only in Create Records, Get Records, and Update Records elements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Use this reference, organized by the data type of the field that you select, to understand the supported operators.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip The Contains and Is Changed operators aren't available as filter conditions. In record-triggered flows, Is Changed is available in Decision elements when the Resource is a field on the `$Record` variable. See [Flow Operators in Decision, Wait, and Collection Filter Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators_condition.htm&release=264.0.0&type=5 "Use condition operators to verify the value of a selected resource. Use conditions in Decision, Wait, and Collection Filter elements.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip To count the number of records returned by this element, store them in a record collection variable and use the Equals Count operator in an Assignment element. See [Flow Operators in Assignment Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators_assignment.htm&release=264.0.0&type=5 "Use Assignment element operators to change the value of a selected resource.").

## Checkbox Fields

When you select a checkbox field under Field, these operators are available. A flow treats `null` as a different value than `false`. If you filter for records whose checkbox field is empty, the flow returns no records.

  
| Operator | Filters to Records Where the Selected Field’s Value ... | Supported Data Types |
| --- | --- | --- |
| Does Not Equal | Doesn’t match what you enter or select for Value | Boolean |
| Equals | Matches what you enter or select for Value | Boolean |
| Is Null | Has no value yet (if you select True for Value) | Boolean |
| In | Matches a value in the collection that you enter for Value. If the collection is empty, the flow stores no records in the output. See Limits in [Flow Data Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_fb.htm&language=en_US). | Boolean |
| Not In | Doesn’t match a value in the collection you enter for Value. If the collection is empty, the flow stores all records in the output. See Limits in [Flow Data Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_fb.htm&language=en_US). | Boolean |

## Currency, Number, and Percent Fields

When you select a currency, number, or percent field under Field, these operators are available.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e208">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e211">Filters to Records Where the Selected Field’s Value ...</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e214">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e208 ">Does Not Equal</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e211 ">Doesn’t match what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e214 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e208 ">Equals</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e211 ">Matches what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e214 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e208 ">Greater Than</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e211 ">Is larger than what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e214 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e208 ">Greater Than or Equal</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e211 ">Is larger than what you enter or select for Value or is the same</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e214 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e208 ">Is Null</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e211 ">Has no value yet (if you select True for Value)</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e214 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e208 ">Less Than</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e211 ">Is smaller than what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e214 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e208 ">Less Than or Equal</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e211 ">Is smaller than what you enter or select for Value or is the same.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e214 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e208 ">In</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e211 ">Matches a value in the collection that you enter for Value. If the collection
              is empty, the flow stores no records in the output. See Limits in <a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_fb.htm&amp;language=en_US" target="_blank">Flow Data Considerations</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e214 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e208 ">Not In</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e211 ">Doesn’t match a value in the collection you enter for Value. If
              the collection is empty, the flow stores all records in the output. See Limits in
              <a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_fb.htm&amp;language=en_US" target="_blank">Flow Data Considerations</a>.
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e214 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Date and Date/Time

When you select a date or date/time field under Field, these operators are available.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e436">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e439">Filters to Records Where the Selected Field’s Value ...</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e442">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e436 ">Does Not Equal</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e439 ">Doesn’t match what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e442 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e436 ">Equals</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e439 ">Matches what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e442 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e436 ">Greater Than</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e439 ">Is a later date or time than what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e442 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e436 ">Greater Than or Equal</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e439 ">Is a later date or time than what you enter or select for Value or is the
              same date or time</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e442 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e436 ">Is Null</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e439 ">Has no value yet (if you select True for Value)</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e442 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e436 ">Less Than</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e439 ">Is an earlier date or time than what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e442 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e436 ">Less Than or Equal</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e439 ">Is an earlier date or time than what you enter or select for Value or is the
              same date or time</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e442 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e436 ">In</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e439 "> Matches a value in the collection that you enter for Value. If the collection
              is empty, the flow stores no records in the output. See Limits in <a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_fb.htm&amp;release=264.0.0&amp;type=5" title="When you create a flow in Flow Builder, familiarize yourself with its limitations and behaviors. For example, Flow Builder supports only a few locales. Because of intellectual property protection, you can’t open flows installed from managed packages, unless the flows are templates.">Flow Builder Considerations</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e442 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e436 ">Not In</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e439 ">Doesn’t match a value in the collection you enter for Value. If
              the collection is empty, the flow stores all records in the output. See Limits in
              <a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_fb.htm&amp;release=264.0.0&amp;type=5" title="When you create a flow in Flow Builder, familiarize yourself with its limitations and behaviors. For example, Flow Builder supports only a few locales. Because of intellectual property protection, you can’t open flows installed from managed packages, unless the flows are templates.">Flow Builder Considerations</a>.
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e442 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Picklist and Text Fields

When you select a picklist or text field under Field, these operators are available. The In and Not In operators don’t support picklist fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e670">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e673">Filters to Records Where the Selected Field’s Value ...</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e676">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e670 ">Contains</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e673 ">Contains what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e676 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Stage</li>

                <li>Text</li>

                <li>Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e670 ">Does Not Equal</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e673 ">Doesn’t match what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e676 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Stage</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e670 ">Equals</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e673 ">Matches what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e676 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Stage</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e670 ">Ends With</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e673 ">Ends with what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e676 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Stage</li>

                <li>Text</li>

                <li>Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e670 ">Is Null</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e673 ">Has no value yet (if you select True for Value)</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e676 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e670 ">Starts With</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e673 ">Begins with what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e676 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Stage</li>

                <li>Text</li>

                <li>Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e670 ">In</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e673 ">Matches a value in the collection that you enter for Value. If the collection
              is empty, the flow stores no records in the output. See Limits in <a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_fb.htm&amp;language=en_US" target="_blank">Flow Data Considerations</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e676 ">
              <ul>
                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e670 ">Not In</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e673 ">Doesn’t match a value in the collection you enter for Value. If
              the collection is empty, the flow stores all records in the output. See Limits in
              <a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_fb.htm&amp;language=en_US" target="_blank">Flow Data Considerations</a>.
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e676 ">
              <ul>
                <li>Text</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Multi-Select Picklist Fields

When you select a multi-select picklist field under Field, these operators are available.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip Be careful when using these operators to filter records based on a multi-select picklist field. Even if two resources have the same items in a multi-select picklist, these differences can cause a mismatch:

- The spacing before or after the semi-colon. For example, one resource’s value is “red; green; blue” and the other’s value is “red;green;blue”
- The order of the items. For example, one resource’s value is “red; green; blue” and the other’s value is “red; blue; green”

For best results, use the INCLUDES function in a flow formula.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e1004">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e1007">Filters to Records Where the Selected Field’s Value ...</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70213e1010">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1004 ">Contains</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1007 ">Contains what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1010 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Stage</li>

                <li>Text</li>

                <li>Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1004 ">Does Not Equal</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1007 ">Doesn’t match what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1010 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Stage</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1004 ">Equals</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1007 ">Matches what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1010 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Stage</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1004 ">Ends With</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1007 ">Ends with what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1010 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Stage</li>

                <li>Text</li>

                <li>Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1004 ">Is Null</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1007 ">Has no value yet (if you select True for Value)</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1010 "><a name="flow_ref_operators_filter__ul_l2j_kdp_s2c"><!-- --></a>
              <ul id="flow_ref_operators_filter__ul_l2j_kdp_s2c">
                <li>Boolean</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1004 ">Starts With</td>

            <td data-label="Filters to Records Where the Selected Field’s Value ..." class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1007 ">Begins with what you enter or select for Value</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d70213e1010 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Stage</li>

                <li>Text</li>

                <li>Time</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Time

When you select a time field under Field, these operators are available.

  
| Operator | Filters to Records Where the Selected Field’s Value ... | Supported Data Types |
| --- | --- | --- |
| Does Not Equal | Doesn’t match what you enter or select for Value | Time |
| Equals | Matches what you enter or select for Value | Time |
| Greater Than | Is a later time than what you enter or select for Value | Time |
| Greater Than or Equal | Is a later time than what you enter or select for Value or is the same time | Time |
| In | Matches a value in the collection that you enter for Value. If the collection is empty, the flow stores no records in the output. See Limits in [Flow Builder Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_fb.htm&release=264.0.0&type=5 "When you create a flow in Flow Builder, familiarize yourself with its limitations and behaviors. For example, Flow Builder supports only a few locales. Because of intellectual property protection, you can’t open flows installed from managed packages, unless the flows are templates."). | Time |
| Is Null | Has no value yet (if you select True for Value) | Boolean |
| Less Than | Is an earlier time than what you enter or select for Value | Time |
| Less Than or Equal | Is an earlier time than what you enter or select for Value or is the same time | Time |
| Not In | Doesn’t match a value in the collection you enter for Value. If the collection is empty, the flow stores all records in the output. See Limits in [Flow Data Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_fb.htm&language=en_US). | Time |