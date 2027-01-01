---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf5bac9d8510a7938c0e87c59d1a0608b64e1d1962e7245cbf5a87f2d0944f35
title: Decision Table Key Terms and Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/reference_decision_table_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.reference_decision_table_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7880e742556a745740756a3285b2a30c7f8d569364f98c949b4d5449125da4b5
description: Let’s take a quick look at the key terms and the workflow, and at how decision tables provide outcomes.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Decision Table Key Terms and Workflow

Let’s take a quick look at the key terms and the workflow, and at how decision tables provide outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

## Key Terms

Before You Create a Decision Table  
| Term | Description |
| --- | --- |
| Business Rules | Rules based on which a decision table provides outcomes. The business rules must be part of a standard object, custom object, or custom metadata type. A decision table can read up to 100,000 rules. |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="While Creating a Decision Table">
        <caption>While Creating a Decision Table</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1302e116">Term</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1302e119">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e116 ">Source Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e119 ">Lets you select the object or the custom metadata type that contains the business
              rules that the decision table reads.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e116 ">Input</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e119 ">Fields from the business rules that the decision table uses to evaluate
              records.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e116 ">Operators</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e119 ">Identify how values are evaluated against the input field. Select an operator for each
              business rule field that’s used as a decision table input.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e116 ">Output</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e119 ">When one or more rules match, these fields from the business rules contain the values
              that the decision table provides as outcomes.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e116 ">Sort Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e119 ">
              <p>When a decision table provides multiple outcomes, the outcomes are first sorted
                based on the selected input or output field. The outcomes provided by the decision
                table are then sorted based on the value of the selected field in the outcome’s
                record.</p>
              <p style="margin-bottom:0;">Outputs can’t be sorted based on picklist and multi-select picklist type
                input or output fields. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e116 ">Input Fields Condition</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e119 ">Selects a condition for the input fields. When the decision table input fields
              evaluate values and the condition matches, outcomes are provided.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e116 ">Custom Logic</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e119 ">Must match for the decision table to provide outcomes.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e116 ">Group By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1302e119 ">Improves the performance of the decision table by grouping business rules with a
              widely used input field.</td>

          </tr>
        </tbody>
      </table>

After Creating a Decision Table  
| Term | Description |
| --- | --- |
| Dataset Link | Allows you to select fields from multiple objects whose values are evaluated by the decision table. Map object fields with the decision table input fields to show the decision table which field values to evaluate. |

When Invoking a Decision Table in Flows  
| Term | Description |
| --- | --- |
| Decision Table action | Invokes active decision tables. You can invoke a decision table to evaluate records of a dataset link. You can also invoke a decision table without a dataset link and enter details about what the decision table evaluates. |

After Updating Business Rules  
| Term | Description |
| --- | --- |
| Refresh | Ensures that the decision table reads new and updated rules. |

## Workflow

1. Define an object or a custom metadata type that contains the business rules.
    
    You can add the rules either to standard objects or to custom objects or custom metadata types that you created.
2. Create a decision table:
    1. Select the object or custom metadata type that contains the business rules.
    2. Select the input and output fields.
3. If necessary, create one or more dataset links.
    
    Use the dataset to determine which field values the decision table evaluates. You can select fields from up to 5 source objects.
4. Invoke the decision table in a flow.
    
    You can also invoke a decision table by using a Connect API.
5. If necessary, update the business rules and refresh the decision table. ![Decision Table workflow diagram.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/decision_table_workflow.png)

## How a Decision Table Provides Outcomes

![Diagram to explain how a decision table provides outcomes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/decision_table_working.png)

#### See Also

- [Business Rules](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_rules.htm&release=264.0.0&type=5 "Decision tables provide outcomes based on business rules. Rules are defined as records in a standard object, custom object, or a custom metadata type. A decision table can read up to 100,000 rules.")
- [Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_create.htm&release=264.0.0&type=5 "Create a decision table and select the object or the custom metadata type that contains the business rules. Select the input fields from the business rules object or the custom metadata type for the decision table to read. Select one or more output fields that contain the values that are used to calculate outcomes.")
- [Add Dataset Links to a Decision Table](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_dataset_link.htm&release=264.0.0&type=5 "A decision table determines outcomes based on field values from different source objects. In a dataset link, you can map the decision table’s input fields with fields of different standard or custom objects.")
- [Invoke a Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_run.htm&release=264.0.0&type=5 "After a decision table is activated, invoke the decision table in a flow to provide outcomes. You can invoke a decision table based either on a schedule or on your company's requirements.")