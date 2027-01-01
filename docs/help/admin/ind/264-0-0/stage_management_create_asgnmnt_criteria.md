---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb36579ab1925d18e6ac1534b91314ed3ca6ba763bf6f82139f979a1918921da
title: Create Stage Assignment Rule Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_create_asgnmnt_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_create_asgnmnt_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 850422472c0e1c46738298508a5223900e74f7c1edecfabdbbbf6392c6b7a362
description: Use stage assignment rule criteria to dynamically apply different stage definitions to records of the same object and record type. Define conditional logic to match records based on field values, and apply a more relevant stage journey without duplicating objects, record types, or page layouts.
products:
  - Manufacturing
release: "264"
---
# Create Stage Assignment Rule Criteria

Use stage assignment rule criteria to dynamically apply different stage definitions to records of the same object and record type. Define conditional logic to match records based on field values, and apply a more relevant stage journey without duplicating objects, record types, or page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2978e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2978e68 ">To configure stage management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2978e68 ">Stage Management Design User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Stage Management, and then select **Stage Definition Assignments**.
2. In All Stage Definition Assignments, click the name of an existing stage definition assignment.
3. In the Stage Assignment Rule Criteria section, click **New**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-stage_management-264-0-0-production-enus/30eec83e-5611-40a9-8b0c-95c8c4571d78/images/icon_note.png)
    
    Note You can add up to 50 stage assignment rule criteria.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2978e142">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2978e145">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2978e142 ">Name </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2978e145 ">Enter a name for the rule criteria to identify the rule entry within the
                  assignment.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2978e142 ">Expression Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2978e145 ">
                  <p>Select the type of logical expression to apply, such as All Conditions Are Met
                    (AND), Any Condition is Met (OR), and Logical Expression is Met. </p>
                  <p style="margin-bottom:0;">You can use Logical
                    Expression is Met to provide a custom logic. For example, (1 AND (2 OR 3)). </p>
                </td>

              </tr>
            </tbody>
          </table>
5. Click **Add Condition** and provide the field name, operator, and value for the condition.
    
    For example, Priority Equals Critical.
    
    The condition defines the field-based logic that determines when this rule gets applied.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-stage_management-264-0-0-production-enus/30eec83e-5611-40a9-8b0c-95c8c4571d78/images/icon_note.png)
    
    Note You can add up to 5 conditions.
6. In the Stage Definition field, search and select the stage definition that you want to assign to when the condition is met.
7. Click **Save**.

The rule criteria is evaluated against a record when the record gets created or updated. If the record matches the condition, the related stage definition is applied. If no conditions match, the default stage definition is used.