---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b4b88479d0275734aff54444eba9826d51cabbe409947d6096e0e3b20c1e1ee
title: Customer Segmentation in Retail Execution (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_customer_target_group_segmentation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_customer_target_group_segmentation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4d8a02291b992a31b3efc4f00157e3be327cf6efa5c50dce3d33aa805ddf0e5
description: Customer segmentation is the clustering of customers into target groups based on specific criteria. Grouping customers can save you time and effort as you can plan and perform activities or tasks at the group level instead of repeating the tasks for each customer. For example, you can create customer target groups or customer sets for a specific product and then plan tasks or activities for those groups or sets.
products:
  - Consumer Goods
release: "264"
---
# Customer Segmentation in Retail Execution (Enhanced Model)

Customer segmentation is the clustering of customers into target groups based on specific criteria. Grouping customers can save you time and effort as you can plan and perform activities or tasks at the group level instead of repeating the tasks for each customer. For example, you can create customer target groups or customer sets for a specific product and then plan tasks or activities for those groups or sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

You can create a customer set with customers from different org unit hierarchies. For example, you can create a customer set for all grocery stores, irrespective of the account they belong to. As the tasks that reps perform at grocery stores are identical, grouping all grocery stores reduces effort and improves accuracy during planning.

Here are some of the tasks that you can perform on customer target groups or customer sets:

- Create activities targeted at your key customers.
- Create visits for customers facing an out-of-stock situation.
- Create visits to check assets only for customers who have assets or have reported an issue.
- Define different sales activities for field sales teams that are responsible for different states.

In a typical business scenario, you can be dealing with 20 customers, each with multiple stores, making manual creation of customer sets impossible. So, if you've created rule templates and rule definitions, then to create customer sets easily and quickly, create segmentation rules. When the rules are run, customer sets are automatically created.

Users who can work with the Customer Segmentation module have these roles and responsibilities:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80974e84">User Persona</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80974e87">Role</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d80974e84 ">HQ Sales Manager</td>

          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d80974e87 ">Manage customer segmentation.</td>

        </tr>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d80974e84 ">Supervisor</td>

          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d80974e87 ">Create activities that are part of store-related job lists and assign the
            activities to sales reps.</td>

        </tr>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d80974e84 ">Sales Reps</td>

          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d80974e87 ">Create visits for the assigned activities.</td>

        </tr>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d80974e84 ">Business Admin</td>

          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d80974e87 ">
            <ul>
              <li>Create segmentation rule templates</li>

              <li>Create segmentation rules</li>

              <li>Define a segmentation rule definition</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

1. **[Create a Segmentation Rule Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_segmentation_rule_template.htm&release=264.0.0&type=5)**  
    To create segmentation rules and segregate them based on sales orgs, create segmentation rule templates. When you create a segmentation rule from a template, the rule is automatically applied only to the sales org that’s specified in the template.
2. **[Create a Segmentation Rule Definition (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_segmentation_rule_definition.htm&release=264.0.0&type=5)**  
    A rule definition is a Salesforce Object Query Language (SOQL) query defined as a string with variables specified in a specific syntax with bound attributes. To create a segmentation rule, create a segmentation rule definition. When creating a segmentation rule, enter a value for the variables defined in the rule definition.
3. **[Add Segmentation Rule Definition Columns (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_segmentation_rule_definition_column.htm&release=264.0.0&type=5)**  
    Segmentation rule definition columns are definitions of placeholders that are added to a SOQL query in a segmentation rule definition. You can add one or more segmentation rule definition columns to a segmentation rule definition.
4. **[Create a Segmentation Rule in Retail Execution (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_segmentation_rule.htm&release=264.0.0&type=5)**  
    To create customer sets, create segmentation rules using segmentation rule templates and segmentation rule definitions. You can use only the segmentation rule templates that are assigned to your sales org.