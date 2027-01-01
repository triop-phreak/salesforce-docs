---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71d9e13cdebbc2abc752e947df18ef2e7e685542e4adbcfc5217cf0374db47e6
title: Learn About Migrating from Workflows to Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_tpm_migrate_workflows_to_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_tpm_migrate_workflows_to_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 142dc8ee69435f3ccc126163fafd20bc6c2452812761d86b5aba7b8633f36480
description: If a workflow is active, check for its corresponding flow, deactivate the workflow, activate the equivalent flow, and test its behavior.
products:
  - Consumer Goods
release: "264"
---
# Learn About Migrating from Workflows to Flows

If a workflow is active, check for its corresponding flow, deactivate the workflow, activate the equivalent flow, and test its behavior.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

There’s no change to your existing workflows and you can continue to work as is. However, we recommend you to transition to flows in a phased manner. These equivalent flows are created for each workflow and bundled with the managed package without any customization.

  
| Workflow Name | Object | Flow Name |
| --- | --- | --- |
| Check AP Category Uniqueness | CBP Category | CGCloud : Check AP Category Uniqueness |
| Populate Unique Product Field | Customer Category Profile | CGCloud : Populate Unique Product Field |
| Check\_Duplicate\_BO\_API\_Name\_And\_SalesOrg | Business Object API | CGCloud : Check\_Duplicate\_BO\_API\_Name\_And\_SalesOrg |
| Check\_Duplicate\_BO\_API\_Entity | Business Object API Entity | CGCloud : Check\_Duplicate\_BO\_API\_Entity |
| Check\_Duplicate\_BO\_API\_Output\_Entity | Business Object API Output Entity | CGCloud : Check\_Duplicate\_BO\_API\_Output\_Entity |
| Check\_Duplicate\_BO\_API\_Name | Business Object API Workflow | CGCloud : Check\_Duplicate\_BO\_API\_Name |
| Check\_Duplicate\_BO\_API\_Workflow\_Step | Business Object API Workflow Step | CGCloud : Check\_Duplicate\_BO\_API\_Workflow\_Step |
| Populate Unique Editable field | KPI Set KPI Definition | CGCloud : Populate Unique Editable field |
| Populate Unique KPI Id | KPI Set KPI Definition | CGCloud : Populate Unique KPI Id |
| Populate Unique Storage Option code field | KPI Set KPI Definition | CGCloud : Populate Unique Storage Option code field |
| Fill Unique Key | Metadata Wizard Configuration | CGCloud : Fill Unique Key |
| Update Usage Combo | Promotion Template Hierarchy | CGCloud : Update Usage Combo |
| RTR: Fill Unique Key | RTR Report Configuration | CGCloud : RTR: Fill Unique Key |
| Check\_Duplicate\_TCCD\_MeasureCode | Tactic Condition Creation Definition | CGCloud : Check\_Duplicate\_TCCD\_MeasureCode |
| Check\_Duplicate\_TTCCD\_MeasureCode | Tactic Template Cond Creation Def | CGCloud : Check\_Duplicate\_TTCCD\_MeasureCode |