---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebb4e03902d95b80b4e1192990ad9f98c82f1a31758dab4786bf1386d5f79b59
title: Supported Data Types and Operators in Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/supported_data_types_and_operators_in_decision_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.supported_data_types_and_operators_in_decision_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc4fb3761df6577c4cee77d00b65a352a251b4858dfc56d7c340f17cb52a8f67
description: Decision tables support specific field types as inputs and outputs. A field’s data type determines the field's available operators.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Supported Data Types and Operators in Decision Tables

Decision tables support specific field types as inputs and outputs. A field’s data type determines the field's available operators.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note If you use decision tables as part of Loyalty Management or Rebate Management, see [Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table.htm&type=5&language=en_US).

Here are the supported data types and operators in decision tables:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note To view data types supported in CSV-based decision tables, check the next section.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33084e85">DATA TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33084e88">SUPPORTED OPERATORS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Text</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.matches_operator_in_decision_tables.htm&amp;release=264.0.0&amp;type=5" title="Use the Matches operator to retrieve an output if the query value is an exact match or a subset of the decision table row value. The Matches operator is case-sensitive and applies only to input fields in the decision table.">Matches</a>
                </li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.bre_doesnotmatch_operator_decision_table.htm&amp;release=264.0.0&amp;type=5" title="Use the Does Not Match operator to retrieve an output if the query value does not match the decision table row value and is also not a subset of the decision table row value. The Does Not Match operator is case-sensitive and applies only to input fields in the decision table.">Does Not
                    Match</a>
                </li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.bre_contains_operator_decision_table.htm&amp;release=264.0.0&amp;type=5" title="Use the Contains operator to retrieve an output if the decision table row value is an exact match or subset of the query value. The Contains operator is case-sensitive and applies only to input fields in the decision table.">Contains</a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Number</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">AutoNumber</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.matches_operator_in_decision_tables.htm&amp;release=264.0.0&amp;type=5" title="Use the Matches operator to retrieve an output if the query value is an exact match or a subset of the decision table row value. The Matches operator is case-sensitive and applies only to input fields in the decision table.">Matches</a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Percentage</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Date</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Date/Time</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Currency</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Checkbox</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Picklist</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.matches_operator_in_decision_tables.htm&amp;release=264.0.0&amp;type=5" title="Use the Matches operator to retrieve an output if the query value is an exact match or a subset of the decision table row value. The Matches operator is case-sensitive and applies only to input fields in the decision table.">Matches</a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Picklist (Multi-Select)</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Exists In</li>

                <li>Does Not Exist In</li>

              </ul>
              <p>For multi-select picklist fields, you can pass only one input value during a
                lookup. </p>
              <p>For example, imagine you have a multi-select picklist field called "Genre" that
                stores the genres applicable to a book. This field has the following picklist
                values: </p>
              <ul>
                <li>Genre1 includes ART and LITERATURE</li>

                <li>Genre2 includes SCIENCE, FINE ART, and FICTION</li>

                <li>Genre3 includes LITERATURE and SCIENCE FICTION</li>

              </ul>
              <p>When you pass an input value for EXISTS IN: </p>
              <p>If the input is "Art," there is no match because the lookup is case sensitive. If
                the input is "ART," it matches Genre1. If the input is "FINE ART," it matches
                Genre2. If the input is "LITERATURE," it matches both Genre1 and Genre3. </p>
              <p>When you pass an input value for DOES NOT EXIST IN: </p>
              <p style="margin-bottom:0;">If the input is "MYSTERY," it matches all genres because "MYSTERY" is not in any
                of the picklist values. If the input is "LITERATURE," it matches Genre2 because
                "LITERATURE" is not in Genre2. If the input is "Art," it matches all genres
                because the lookup is case sensitive and "Art" does not match "ART." </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Lookup</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Master Detail</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">Email</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.matches_operator_in_decision_tables.htm&amp;release=264.0.0&amp;type=5" title="Use the Matches operator to retrieve an output if the query value is an exact match or a subset of the decision table row value. The Matches operator is case-sensitive and applies only to input fields in the decision table.">Matches</a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e85 ">URL</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e88 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.matches_operator_in_decision_tables.htm&amp;release=264.0.0&amp;type=5" title="Use the Matches operator to retrieve an output if the query value is an exact match or a subset of the decision table row value. The Matches operator is case-sensitive and applies only to input fields in the decision table.">Matches</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Supported Data Types in CSV-based Decision Tables

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33084e535">DATA TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33084e538">SUPPORTED OPERATORS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e535 ">Date</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e538 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e535 ">Date/Time</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e538 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e535 ">Text</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e538 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.matches_operator_in_decision_tables.htm&amp;release=264.0.0&amp;type=5" title="Use the Matches operator to retrieve an output if the query value is an exact match or a subset of the decision table row value. The Matches operator is case-sensitive and applies only to input fields in the decision table.">Matches</a>
                </li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.bre_doesnotmatch_operator_decision_table.htm&amp;release=264.0.0&amp;type=5" title="Use the Does Not Match operator to retrieve an output if the query value does not match the decision table row value and is also not a subset of the decision table row value. The Does Not Match operator is case-sensitive and applies only to input fields in the decision table.">Does Not
                    Match</a>
                </li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.bre_contains_operator_decision_table.htm&amp;release=264.0.0&amp;type=5" title="Use the Contains operator to retrieve an output if the decision table row value is an exact match or subset of the query value. The Contains operator is case-sensitive and applies only to input fields in the decision table.">Contains</a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e535 ">Number</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e538 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e535 ">Percentage</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e538 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e535 ">Currency</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e538 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

                <li>Less Than</li>

                <li>Less or Equal</li>

                <li>Greater Than</li>

                <li>Greater or Equal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e535 ">Boolean</td>

            <td data-label="SUPPORTED OPERATORS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33084e538 ">
              <ul>
                <li>Equals</li>

                <li>Not Equals</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- **[Matches Operator in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.matches_operator_in_decision_tables.htm&release=264.0.0&type=5)**  
    Use the Matches operator to retrieve an output if the query value is an exact match or a subset of the decision table row value. The Matches operator is case-sensitive and applies only to input fields in the decision table.
- **[Does Not Match Operator in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_doesnotmatch_operator_decision_table.htm&release=264.0.0&type=5)**  
    Use the Does Not Match operator to retrieve an output if the query value does not match the decision table row value and is also not a subset of the decision table row value. The Does Not Match operator is case-sensitive and applies only to input fields in the decision table.
- **[Contains Operator in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_contains_operator_decision_table.htm&release=264.0.0&type=5)**  
    Use the Contains operator to retrieve an output if the decision table row value is an exact match or subset of the query value. The Contains operator is case-sensitive and applies only to input fields in the decision table.