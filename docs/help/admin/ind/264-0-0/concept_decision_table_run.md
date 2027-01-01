---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1c77a757829119990cb55725fe8a0794bd62c44fbf3389599933e728cfbc027
title: Invoke a Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_decision_table_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66dcac254b74e68013be1015ff308fba8e985bfbca1488e149de72467b9de8f9
description: After a decision table is activated, invoke the decision table in a flow to provide outcomes. You can invoke a decision table based either on a schedule or on your company's requirements.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Invoke a Decision Table

After a decision table is activated, invoke the decision table in a flow to provide outcomes. You can invoke a decision table based either on a schedule or on your company's requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

Decision tables are invoked using a custom action in flows.

If a decision table contains one or more dataset links, you can invoke a decision table and provide outcomes for the records of the dataset link object. To run a decision table without a dataset link, specify the values for each input field of the decision table.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_important.png)

Important For an input field that's of the type picklist, you can't use comma or semicolon to enter multiple values.

If the decision table uses an input field to group the business rules, include the input field and the value of the input field when you invoke the decision table.

After a decision table evaluates a record or a value, these outcomes are provided.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1185e81">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1185e84">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1185e81 ">Outcome Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1185e84 ">Indicates the type of outcome provided by the decision table. A decision table can
            provide one, multiple, or zero outcomes.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1185e81 ">Single Outcome</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1185e84 ">
            <p>Stores the outcome when only one outcome is provided by the decision table. </p>
            <p style="margin-bottom:0;">If
              multiple outcomes are provided, only one of the outcomes is stored. If an input or output
              field of the decision table is selected to sort the outcomes, then the first outcome
              provided based on the sort order is stored.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1185e81 ">Outcome List</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1185e84 ">
            <p>Stores two or more outcomes provided by the decision table.</p>
            <p style="margin-bottom:0;">If an input or output
              field of the decision table is selected to sort the outcomes, then the outcomes are provided
              in the sort order selected in the decision table.</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Invoke a Decision Table Without Dataset Link](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_run.htm&release=264.0.0&type=5)**  
    You can provide specific values that a decision table can use to provide outcomes. You can define separate sets of values for each input field of a decision table.
- **[Invoke a Decision Table with a Dataset Link](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_run_dataset_link.htm&release=264.0.0&type=5)**  
    A decision table can evaluate records of an object selected as a dataset link in a decision table.
- **[How Many Times Can I Invoke Decision Tables?](https://help.salesforce.com/s/articleView?id=ind.reference_decision_table_invoke_limit.htm&release=264.0.0&type=5)**  
    You can invoke decision tables up to a maximum of 430,000 times per hour. In addition, you can invoke decision tables that evaluate fewer than 10,000 business rules up to a maximum of 400,000 times per hour. And you can invoke decision tables that evaluate more than 10,000 business rules up to a maximum of 30,000 times per hour. The limits are cumulative for all decision tables in your Salesforce org, and not for each decision table.

#### See Also

- [Decision Table Key Terms and Workflow](https://help.salesforce.com/s/articleView?id=ind.reference_decision_table_workflow.htm&release=264.0.0&type=5 "Let’s take a quick look at the key terms and the workflow, and at how decision tables provide outcomes.")
- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Decision Table Apex Methods](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/decision_table_apex_methods.htm)
- [Decision Table APIs](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_decision_table_execution.htm)
- [Business Rule Grouping](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table_group_rules.htm&release=264.0.0&type=5 "Group your business rules with a frequently used input field to reduce the number of rows to process. Grouping splits your business rules into multiple groups and evaluates only the required group.")
- [Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.task_decision_table_create.htm&release=264.0.0&type=5 "Create a decision table and select the object or the custom metadata type that contains the business rules. Select the input fields from the business rules object or the custom metadata type for the decision table to read. Select one or more output fields that contain the values that are used to calculate outcomes.")