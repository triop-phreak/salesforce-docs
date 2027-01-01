---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce3f635bf2efabaabdb21b9a51b3614e6eb688d075396ee211ffe89f9df24a08
title: Add Dataset Links to a Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_decision_table_dataset_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_decision_table_dataset_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7007e62d4a95a1de8be7d7db4b1191d409f445aeaa03badc958bebad6c539d9f
description: A decision table determines outcomes based on field values from different source objects. In a dataset link, you can map the decision table’s input fields with fields of different standard or custom objects.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Dataset Links to a Decision Table

A decision table determines outcomes based on field values from different source objects. In a dataset link, you can map the decision table’s input fields with fields of different standard or custom objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4334e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4334e60 ">To create a dataset link:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4334e60 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

The mapping informs the decision table of the field value to be evaluated by an input field. If you don’t map an input field to an object field, the decision table ignores the input field when it reads the rules.

You can only map object fields to input fields of the same data type. Also, you can’t map Picklist (Multi-Select) type input fields with Picklist (Multi-Select) type source object fields. You can map Picklist (Multi-Select) input fields with source object fields of the type Text, Picklist, or Lookup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note A decision table can contain up to 5 dataset links.

1. Open the decision table that you want to add a dataset link to.
2. On the Dataset Links card, click **New**.
3. Provide these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4334e135">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4334e138">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4334e135 ">Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d4334e138 ">Enter the name of the dataset link. The API name is autopopulated based on the name
                  you enter.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4334e135 ">Source Object</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d4334e138 ">
                  <p>Select the objects that contain the fields whose values that the decision table must
                    evaluate.</p>
                  <p style="margin-bottom:0;">You can select up to 5 source objects. If the decision table contains an
                    input field to group the business rules, select a source object and a field for the
                    source object.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4334e135 ">Source Object Field</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d4334e138 ">Map the fields of the selected source objects with the decision table’s input
                  fields.</td>

              </tr>
            </tbody>
          </table> ![Example of a Dataset Link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/decision_table/images/decision_table_dataset_link.png)
4. Save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_example.png)

Example

A company wants to determine a discount on orders based on the product name and the order quantity. The business rules that the decision table uses to calculate the discount percentage are stored in the Order Discount custom object. These input fields are selected from the Order Discount custom object: Product Name and Quantity. In the dataset link, the Product Name field is mapped to the Product Name of the Product object. And the Quantity field is mapped to the Order Quantity field of the Order object. When the decision table evaluates an order to determine the discount, it evaluates the value stored in the Order Quantity field of the Order object. It also evaluates the value stored in the Product Name field of the Product object.

#### See Also

- [Decision Table Key Terms and Workflow](https://help.salesforce.com/s/articleView?id=ind.reference_decision_table_workflow.htm&release=264.0.0&type=5 "Let’s take a quick look at the key terms and the workflow, and at how decision tables provide outcomes.")
- [Create a Dataset Link to Map Order Fields (Example)](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_dataset_link_example.htm&release=264.0.0&type=5 "In this example, a decision table is already created to determine the discount percentage for orders. Next, create a dataset link to map the Order and Product object fields with the decision table input fields. The mapping informs the decision table of the Order and Product field values that must be evaluated to decide the discounts.")
- [Invoke a Decision Table with a Dataset Link](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_run_dataset_link.htm&release=264.0.0&type=5 "A decision table can evaluate records of an object selected as a dataset link in a decision table.")
- [Decision Table Metadata API](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/decision_table_metadata_api.htm)
- [Business Rule Grouping](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_group_rules.htm&release=264.0.0&type=5 "Group your business rules with a frequently used input field to reduce the number of rows to process. Grouping splits your business rules into multiple groups and evaluates only the required group.")