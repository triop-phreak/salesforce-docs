---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef3de20279b7c5667e3cf9fff75a16d224af3fca0b200b7e4016a68f2458672d
title: Flow Approval Processes Operators in Decision Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_ref_operators_condition.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0899388ecefc38d9901ba227ef380c1e370609e7eb3277e775aeb6fa4b85f2af
description: Use condition operators to verify the value of a selected resource. Conditions are used in Decision elements.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Approval Processes Operators in Decision Elements

Use condition operators to verify the value of a selected resource. Conditions are used in Decision elements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

Use this reference to understand the supported operators. The list is organized according to the data type that you select for Resource.

- [Apex-Defined](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5)
- [Boolean](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5)
- [Collection](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5)
- [Currency](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5)
- [Date](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5)
- [Date/Time](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5)
- [Multi-Select Picklist](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5)
- [Number](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5)
- [Picklist](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5)
- [Record](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5)
- [Text](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5)

## Apex-Defined

To determine which operators are supported, match the @AuraEnabled attribute’s Apex data type with the flow approval process data type in this reference.

 
| Apex Data Type | Flow Approval Process Data Type |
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
          <tr class="" id="automate_automated_approvals_ref_operators_condition__tableHeader">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e251">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e254">True if...</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e257">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e251 ">Does Not Equal</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e254 ">The value of the selected Resource doesn’t match what you enter or select for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e257 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e251 ">Equals</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e254 ">
              <p>The value of the selected Resource matches what you enter or select for Value.</p>
              <ul>
                <li>If the orchestration run associated with a parent approval submission took an
                  outcome, that decision outcome resolves to <code>true</code>.</li>

                <li>If the orchestration run associated with a parent approval submission
                  evaluated the manual conditions for a decision outcome, but didn’t take it, that
                  decision outcome resolves to <code>false</code>.</li>

                <li>If the orchestration run associated with a parent approval submission didn’t
                  evaluate the manual conditions for a decision outcome, the decision outcome
                  resolves to <code>null</code>.</li>

                <li>If the orchestration run associated with a parent approval submission used AI
                  to determine which decision outcome to take, all other decision outcomes resolve
                  to <code>false</code>.</li>

                <li>If the orchestration run associated with a parent approval submission executed
                  a stage element without error, the stage element resolves to
                  <code>true</code>.
                </li>

                <li>If the orchestration run associated with a parent approval submission
                  encountered a fault during its execution of a stage element, the stage element
                  resolves to <code>false</code>.</li>

                <li>If the orchestration run associated with a parent approval submission didn’t
                  execute a stage element, the stage element resolves to
                  <code>null</code>.
                </li>

              </ul>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e257 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e251 ">Has Error</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e254 ">Only supported in Decision elements, the Resource is a Decision or Stage
              element in the flow approval process. Use to determine whether the resource
              encountered an error during the orchestration run associated with a parent flow
              approval process.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e257 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e251 ">Is Blank</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e254 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value similar to Is Null.
              See <a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&amp;release=264.0.0&amp;type=5">Text</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e257 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e251 ">Is Null</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e254 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e257 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e251 ">Was Set</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e254 ">The value for Resource is a field on a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the flow
              approval process.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e257 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e251 ">Was Visited</td>

            <td data-label="True if..." class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e254 ">Only supported in Decision elements, the Resource is a Decision or Stage
              element in the flow approval process. Use to determine whether the orchestration run
              associated with a parent approval process visited the specified element. </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e257 ">Boolean</td>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e423">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e426">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e429">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e423 ">Contains</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e426 ">An item in the collection that’s selected for Resource contains the exact same
              value as Value. </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e429 ">
              <p>Resource of the same data type. </p>
              <p style="margin-bottom:0;">For record collection variables, only record
                resources with the same object type are supported.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e423 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e426 ">
              <p>The collection that’s selected for Resource doesn’t match the collection that’s
                selected for Value.</p>
              <p style="margin-bottom:0;">If two record collection variables include different fields or
                if the fields have different values, they’re unequal.</p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e429 ">
              <p>Collection of the same data type.</p>
              <p style="margin-bottom:0;">For record collection variables, only
                record collection variables with the same object type are supported.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e423 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e426 ">
              <p>The collection that’s selected for Resource matches the collection that’s
                selected for Value.</p>
              <p style="margin-bottom:0;">If two record collection variables include the same fields and
                those fields have the same values, they’re equal.</p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e429 ">
              <p>Collection of the same data type.</p>
              <p style="margin-bottom:0;" dir="ltr">For record collection variables,
                only record collection variables with the same object type are
                supported.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e423 ">Is Empty</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e426 ">An empty collection</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e429 ">Boolean</td>

          </tr>
          <tr class="" id="automate_automated_approvals_ref_operators_condition__isNullPlural">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e423 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e426 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e429 ">Boolean</td>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e532">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e535">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e538">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e532 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e535 ">The value for Resource doesn’t match what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e538 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e532 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e535 ">The value for Resource matches what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e538 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e532 ">Greater Than</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e535 ">The value for Resource is larger than what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e538 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e532 ">Greater Than or Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e535 ">The value for Resource is larger than what’s entered or selected for Value or
              is the same.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e538 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e532 ">Less Than</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e535 ">The value for Resource is smaller than what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e538 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e532 ">Less Than or Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e535 ">The value for Resource is smaller than what’s entered or selected for Value or
              is the same.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e538 ">
              <ul>
                <li>Currency</li>

                <li>Number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e532 ">Is Blank</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e535 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value similar to Is Null.
              See <a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&amp;release=264.0.0&amp;type=5">Text</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e538 ">Boolean</td>

          </tr>
          <tr class="" id="automate_automated_approvals_ref_operators_condition__isnullSingle">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e532 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e535 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e538 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e532 ">Was Set</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e535 ">The value for Resource is a field on a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the flow
              approval process.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e538 ">Boolean</td>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e739">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e742">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e745">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e739 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e742 ">The value for Resource doesn’t match what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e745 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e739 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e742 ">The value for Resource matches what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e745 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e739 ">Greater Than</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e742 ">The value for Resource is a later date or time than what’s entered or selected
              for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e745 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e739 ">Greater Than or Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e742 ">The value for Resource is a later date or time than what’s entered or selected
              for Value or is the same date or time.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e745 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e739 ">Less Than</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e742 ">The value for Resource is an earlier date or time than what’s entered or
              selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e745 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e739 ">Less Than or Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e742 ">The value for Resource is an earlier date or time than what’s entered or
              selected for Value or is the same date or time.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e745 ">
              <ul>
                <li>Date</li>

                <li>Date/Time</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e739 ">Is Blank</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e742 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value similar to Is Null.
              See <a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&amp;release=264.0.0&amp;type=5">Text</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e745 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e739 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e742 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e745 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e739 ">Was Set</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e742 ">The value for Resource is a field on a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the flow
              approval process.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e745 ">Boolean</td>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e948">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e951">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e954">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e948 ">Contains</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e951 ">
              <p>The value for Resource contains what’s entered or selected for Value.</p>
              <p style="margin-bottom:0;">For
                example, if the value of <code>{!varPicklist}</code> is
                <code>yellow-green</code>, the condition <code>{!varPicklist}</code>
                <strong>Contains</strong>
                <code>green</code> evaluates to <code>TRUE</code>.
              </p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e954 ">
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
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e948 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e951 ">The value for Resource doesn’t match what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e954 ">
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
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e948 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e951 ">The value for Resource matches what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e954 ">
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
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e948 ">Is Blank</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e951 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value similar to Is Null.
              See <a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&amp;release=264.0.0&amp;type=5">Text</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e954 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e948 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e951 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e954 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e948 ">Was Set</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e951 ">The value for Resource is a field on a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the flow
              approval process.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e954 ">Boolean</td>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e1175">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e1178">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e1181">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1175 ">Contains</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1178 ">
              <p>The value for Resource contains what’s entered or selected for Value. </p>
              <p>When
                you use this operator for a multi-select picklist resource, be aware of the values
                that a user can enter. If you want to check that a specific value is included and
                that value is also included as part of another value, create a flow approval
                process formula resource that uses the INCLUDES() function. </p>
              <p style="margin-bottom:0;">For example,
                your org has a Color multi-select picklist value. Among the possible values are
                “green” and “yellow-green”. If both “green” and “yellow-green” are acceptable
                values, use the Contains operator in a flow approval process condition. If only
                “green” is an acceptable value, create a formula that uses the INCLUDES()
                function.</p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1181 ">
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
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1175 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1178 ">
              <p>The value for Resource doesn’t match what’s entered or selected for Value.
              </p>
              <p style="margin-bottom:0;">Order matters. If you aren’t sure how the values that you’re checking for are
                ordered, use the INCLUDES() function in a flow approval process formula. For
                example, if you compare “red; blue; green” to “blue; green; red” using the Does
                Not Equal operator, that condition resolves to true.</p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1181 ">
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
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1175 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1178 ">
              <p>The value for Resource exactly matches what’s entered or selected for Value.
              </p>
              <p style="margin-bottom:0;">Order matters. If you aren’t sure how the values that you’re checking for are
                ordered, use the INCLUDES() function in a flow approval process formula. For
                example, if you compare “red; blue; green” to “blue; green; red” using the Equals
                operator, that condition resolves to <code>false</code>.</p>
            </td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1181 ">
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
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1175 ">Is Blank</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1178 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value similar to Is Null.
              See <a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&amp;release=264.0.0&amp;type=5">Text</a>.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1181 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1175 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1178 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1181 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1175 ">Was Set</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1178 ">The value for Resource is a field on a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the flow
              approval process.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1181 ">Boolean</td>

          </tr>
        </tbody>
      </table>

## Record

Check whether a record resource’s value matches another value or resource.

  
| Operator | True If | Supported Data Types |
| --- | --- | --- |
| Does Not Equal | The value for Resource doesn’t match what’s entered or selected for Value. | Record with the same object type |
| Equals | The value for Resource matches what’s entered or selected for Value. | Record with the same object type |
| Is Blank | The value for Resource is either not set or references no value. Use to determine whether a field or variable value is set to no value similar to Is Null. See [Text](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_operators_condition.htm&release=264.0.0&type=5). | Boolean |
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e1478">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e1481">True If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40468e1484">Supported Data Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1478 ">Contains</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1481 ">The value for Resource contains what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1484 ">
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
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1478 ">Does Not Equal</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1481 ">The value for Resource doesn’t match what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1484 ">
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
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1478 ">Equals</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1481 ">The value for Resource matches what’s entered or selected for Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1484 ">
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
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1478 ">Ends With</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1481 ">The end of the value for Resource matches what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1484 ">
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
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1478 ">Is Blank</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1481 ">The value for Resource is set to zero characters or only white space. Use to
              determine whether a field or variable value is set to zero characters or only white
              space.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1484 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1478 ">Is Null</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1481 ">The value for Resource is either not set or references no value. Use to
              determine whether a field or variable value is set to no value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1484 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1478 ">Starts With</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1481 ">The beginning of the value for Resource matches what’s entered or selected for
              Value.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1484 ">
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
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1478 ">Was Set</td>

            <td data-label="True If" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1481 ">The value for Resource is a field on a record variable, and that field has been
              populated with a value at least one time in a flow called by a step in the flow
              approval process.</td>

            <td data-label="Supported Data Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d40468e1484 ">Boolean</td>

          </tr>
        </tbody>
      </table>