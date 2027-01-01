---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba018edd0f7a0259958b0d1270f5cdc2a086969b74de29799cdbd69834a27fd8
title: Flow Orchestration Operators in Decision Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_ref_operators_condition.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c4c1149c36905b29caac1af133265cad8f52c7157bcaae823a7b798497056f4
description: Use condition operators to verify the value of a selected resource. Conditions are used in Decision elements.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Orchestration Operators in Decision Elements

Use condition operators to verify the value of a selected resource. Conditions are used in Decision elements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

Use this reference to understand the supported operators. The list is organized according to the data type that you select for Resource.

- [Apex-Defined](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5)
- [Boolean](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5)
- [Collection](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5)
- [Currency](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5)
- [Date](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5)
- [Date/Time](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5)
- [Multi-Select Picklist](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5)
- [Number](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5)
- [Picklist](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5)
- [Record](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5)
- [Text](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5)

## Apex-Defined

To determine which operators are supported, match the @AuraEnabled attribute’s Apex data type with the Flow Orchestration data type in this reference.

 
| Apex Data Type | Flow Orchestration Data Type |
| --- | --- |
| Boolean | Boolean |
| Date | Date |
| DateTime | Date/Time |
| Decimal | Number |
| Double | Number |
| Integer | Number |
| List | Collection |
| Long | Number |
| String | Text |

## Boolean

Check whether a Boolean resource’s value matches another value or resource.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:12.004801920768307%">
          <col style="width:69.98799519807923%">
          <col style="width:18.007202881152462%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="" id="orchestrator_ref_operators_condition__tableHeader">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e251">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e254">True if...</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e257">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e251 ">Does Not Equal</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e254 ">The value of the selected Resource doesn’t match what you enter or select for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e257 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e251 ">Equals</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e254 ">
              <p>The value of the selected Resource matches what you enter or select for Value.</p>
              <ul>
                <li>If the orchestration run took an outcome, that decision outcome resolves to
                  <code>true</code>.
                </li>

                <li>If the orchestration run evaluated the manual conditions for a decision
                  outcome, but didn’t take it, that decision outcome resolves to
                  <code>false</code>.
                </li>

                <li>If the orchestration run didn’t evaluate the manual conditions for a decision
                  outcome, the decision outcome resolves to <code>null</code>.</li>

                <li>If the orchestration run used AI to determine which decision outcome to take,
                  all other decision outcomes resolve to <code>false</code>.</li>

                <li>If the orchestration run executed a stage element without error, the stage
                  element resolves to <code>true</code>. </li>

                <li>If the orchestration run encountered a fault during its execution of a stage
                  element, the stage element resolves to <code>false</code>. </li>

                <li>If the orchestration run didn’t execute a stage element, the stage element
                  resolves to <code>null</code>.</li>

              </ul>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e257 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e251 ">Has Error</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e254 ">Only supported in Decision elements, the Resource is a Decision or Stage
              element in the orchestration. Use to determine whether the resource encountered an
              error during the orchestration run. </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e257 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e251 ">Is Blank</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e254 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value similar to Is Null.
              See <a href="https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&amp;release=264.0.0&amp;type=5">Text</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e257 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e251 ">Is Null</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e254 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e257 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e251 ">Was Set</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e254 ">The value for Resource is a field in a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the
              orchestration.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e257 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e251 ">Was Visited</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e254 ">Only supported in Decision elements, the Resource is a Decision or Stage
              element in the orchestration. Use to determine whether the orchestration run visited
              the specified element.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e257 ">Boolean</td>

          </tr>
        </tbody>
      </table>

## Collection

Check whether a Collection resource’s value contains or matches another value or resource.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:42.857142857142854%">
          <col style="width:42.857142857142854%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e424">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e427">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e430">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e424 ">Contains</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e427 ">An item in the collection that’s selected for Resource contains the exact same value
              as Value. </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e430 ">
              <p>Resource of the same data type. </p>
              <p style="margin-bottom:0;">For record collection variables, only record
                resources with the same object type are supported.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e424 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e427 ">
              <p>The collection that’s selected for Resource doesn’t match the collection that’s
                selected for Value.</p>
              <p style="margin-bottom:0;">If two record collection variables include different fields or if the
                fields have different values, they’re unequal.</p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e430 ">
              <p>Collection of the same data type.</p>
              <p style="margin-bottom:0;">For record collection variables, only record
                collection variables with the same object type are supported.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e424 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e427 ">
              <p>The collection that’s selected for Resource matches the collection that’s selected for
                Value.</p>
              <p style="margin-bottom:0;">If two record collection variables include the same fields and those fields have
                the same values, they’re equal.</p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e430 ">
              <p>Collection of the same data type.</p>
              <p style="margin-bottom:0;" dir="ltr">For record collection variables, only
                record collection variables with the same object type are supported.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e424 ">Is Empty</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e427 ">An empty collection</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e430 ">Boolean</td>

          </tr>
          <tr class="" id="orchestrator_ref_operators_condition__isNullPlural">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e424 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e427 ">The value for Resource is either not set or references no value. Use to determine
              whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e430 ">Boolean</td>

          </tr>
        </tbody>
      </table>

## Currency and Number

Check whether a Currency or Number resource’s value matches, is larger than, or is smaller than another value or resource.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:12.004801920768307%">
          <col style="width:69.98799519807923%">
          <col style="width:18.007202881152462%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e533">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e536">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e539">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e533 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e536 ">The value for Resource doesn’t match what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e539 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e533 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e536 ">The value for Resource matches what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e539 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e533 ">Greater Than</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e536 ">The value for Resource is larger than what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e539 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e533 ">Greater Than or Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e536 ">The value for Resource is larger than what’s entered or selected for Value or is the
              same.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e539 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e533 ">Less Than</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e536 ">The value for Resource is smaller than what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e539 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e533 ">Less Than or Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e536 ">The value for Resource is smaller than what’s entered or selected for Value or is the
              same.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e539 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e533 ">Is Blank</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e536 ">The value for Resource is either not set or references no value. Use to determine
              whether a field or variable value is set to no value similar to Is Null. See <a href="https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&amp;release=264.0.0&amp;type=5">Text</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e539 ">Boolean</td>

          </tr>
          <tr class="" id="orchestrator_ref_operators_condition__isnullSingle">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e533 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e536 ">The value for Resource is either not set or references no value. Use to determine
              whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e539 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e533 ">Was Set</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e536 ">The value for Resource is a field in a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the
              orchestration.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e539 ">Boolean</td>

          </tr>
        </tbody>
      </table>

## Date and Date/Time

Check whether a Date or Date/Time resource’s value matches, is before, or is after another value or resource.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:12.004801920768307%">
          <col style="width:69.98799519807923%">
          <col style="width:18.007202881152462%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e740">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e743">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e746">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e740 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e743 ">The value for Resource doesn’t match what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e746 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e740 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e743 ">The value for Resource matches what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e746 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e740 ">Greater Than</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e743 ">The value for Resource is a later date or time than what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e746 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e740 ">Greater Than or Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e743 ">The value for Resource is a later date or time than what’s entered or selected for
              Value or is the same date or time.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e746 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e740 ">Less Than</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e743 ">The value for Resource is an earlier date or time than what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e746 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e740 ">Less Than or Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e743 ">The value for Resource is an earlier date or time than what’s entered or selected for
              Value or is the same date or time.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e746 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e740 ">Is Blank</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e743 ">The value for Resource is either not set or references no value. Use to determine
              whether a field or variable value is set to no value similar to Is Null. See <a href="https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&amp;release=264.0.0&amp;type=5">Text</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e746 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e740 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e743 ">The value for Resource is either not set or references no value. Use to determine
              whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e746 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e740 ">Was Set</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e743 ">The value for Resource is a field in a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the
              orchestration.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e746 ">Boolean</td>

          </tr>
        </tbody>
      </table>

## Picklist

Check whether a Picklist resource’s value matches or contains another value or resource.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note These operators treat the resource’s value as a text value.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:12.004801920768307%">
          <col style="width:69.98799519807923%">
          <col style="width:18.007202881152462%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e949">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e952">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e955">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e949 ">Contains</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e952 ">
              <p>The value for Resource contains what’s entered or selected for Value.</p>
              <p style="margin-bottom:0;">For example,
                if the value of <code>{!varPicklist}</code> is <code>yellow-green</code>, the condition <code>{!varPicklist}</code>
                <strong>Contains</strong>
                <code>green</code> evaluates to <code>TRUE</code>.
              </p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e955 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e949 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e952 ">The value for Resource doesn’t match what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e955 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e949 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e952 ">The value for Resource matches what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e955 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e949 ">Is Blank</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e952 ">The value for Resource is either not set or references no value. Use to determine
              whether a field or variable value is set to no value similar to Is Null. See <a href="https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&amp;release=264.0.0&amp;type=5">Text</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e955 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e949 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e952 ">The value for Resource is either not set or references no value. Use to determine
              whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e955 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e949 ">Was Set</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e952 ">The value for Resource is a field in a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the
              orchestration.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e955 ">Boolean</td>

          </tr>
        </tbody>
      </table>

## Multi-Select Picklist

Check whether a multi-select picklist resource’s value matches or contains another value or resource.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note These operators treat the resource’s value as a text value. If the resource’s value includes multiple items, the operators treat the value as one string that happens to include semicolons. It doesn’t treat each selection as a different value. For example, the operators treat `red; blue; green` as a single value rather than three separate values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:12.004801920768307%">
          <col style="width:69.98799519807923%">
          <col style="width:18.007202881152462%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e1176">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e1179">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e1182">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1176 ">Contains</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1179 ">
              <p>The value for Resource contains what’s entered or selected for Value. </p>
              <p>When you use
                this operator for a multi-select picklist resource, be aware of the values that a user can
                enter. If you want to check that a specific value is included and that value is also
                included as part of another value, create an orchestration formula resource that uses the
                INCLUDES() function. </p>
              <p style="margin-bottom:0;">For example, your org has a Color multi-select picklist value.
                Among the possible values are “green” and “yellow-green”. If both “green” and
                “yellow-green” are acceptable values, use the Contains operator in an orchestration
                condition. If only “green” is an acceptable value, create a formula that uses the
                INCLUDES() function.</p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1182 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1176 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1179 ">
              <p>The value for Resource doesn’t match what’s entered or selected for Value. </p>
              <p style="margin-bottom:0;">Order
                matters. If you aren’t sure which order the values that you’re checking for appear in, use
                the INCLUDES() function in an orchestration formula. For example, if you compare “red;
                blue; green” to “blue; green; red” using the Does Not Equal operator, that condition
                resolves to true.</p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1182 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1176 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1179 ">
              <p>The value for Resource exactly matches what’s entered or selected for Value. </p>
              <p style="margin-bottom:0;">Order
                matters.
                If you aren’t sure of the order that the values you’re checking for
                appear, use the INCLUDES() function in an orchestration formula. For
                example, if you compare “red; blue; green” to “blue; green; red” using the Equals operator,
                that condition resolves to <code>false</code>.</p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1182 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1176 ">Is Blank</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1179 ">The value for Resource is either not set or references no value. Use to determine
              whether a field or variable value is set to no value similar to Is Null. See <a href="https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&amp;release=264.0.0&amp;type=5">Text</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1182 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1176 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1179 ">The value for Resource is either not set or references no value. Use to determine
              whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1182 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1176 ">Was Set</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1179 ">The value for Resource is a field in a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the
              orchestration.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1182 ">Boolean</td>

          </tr>
        </tbody>
      </table>

## Record

Check whether a record resource’s value matches another value or resource.

  
| Operator | True If | Supported Data Types |
| --- | --- | --- |
| Does Not Equal | The value for Resource doesn’t match what’s entered or selected for Value. | Record with the same object type |
| Equals | The value for Resource matches what’s entered or selected for Value. | Record with the same object type |
| Is Blank | The value for Resource is either not set or references no value. Use to determine whether a field or variable value is set to no value similar to Is Null. See [Text](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_operators_condition.htm&release=264.0.0&type=5). | Boolean |
| Is Null | The value for Resource is either not set or references no value. Use to determine whether a field or variable value is set to no value. | Boolean |

## Text

Check whether a Text resource’s value matches, contains, ends with, or starts with another value or resource.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:12.004801920768307%">
          <col style="width:69.98799519807923%">
          <col style="width:18.007202881152462%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e1479">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e1482">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141044e1485">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1479 ">Contains</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1482 ">The value for Resource contains what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1485 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1479 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1482 ">The value for Resource doesn’t match what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1485 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1479 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1482 ">The value for Resource matches what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1485 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1479 ">Ends With</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1482 ">The end of the value for Resource matches what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1485 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1479 ">Is Blank</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1482 ">The value for Resource is set to zero characters or only white space. Use to determine
              whether a field or variable value is set to zero characters or only white space.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1485 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1479 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1482 ">The value for Resource is either not set or references no value. Use to determine
              whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1485 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1479 ">Starts With</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1482 ">The beginning of the value for Resource matches what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1485 ">
              <ul>
                <li>Boolean</li>

                <li>Currency</li>

                <li>Date</li>

                <li>Date/Time</li>

                <li>Multi-Select Picklist</li>

                <li>Number</li>

                <li>Picklist</li>

                <li>Text</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1479 ">Was Set</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1482 ">The value for Resource is a field in a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the
              orchestration.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d141044e1485 ">Boolean</td>

          </tr>
        </tbody>
      </table>