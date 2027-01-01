---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e6d1f5ac0bab9a95ff1187addd3cc95d73991b853b32869b4cf2b0d11c1dbe4
title: Create SOQL Filter Condition Using Simple Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_setup_create_soql_simple_editor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_soql_simple_editor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a24ceb1da68ab8aa9c890be1834eab6c563ee0f930cba1696705f6750c90002
description: Use the Simple Editor to build basic SOQL filter conditions for object data. The Simple Editor guides you through assembling condition logic and supports dynamic variables.
products:
  - Life Sciences
release: "264"
---
# Create SOQL Filter Condition Using Simple Editor

Use the Simple Editor to build basic SOQL filter conditions for object data. The Simple Editor guides you through assembling condition logic and supports dynamic variables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76403e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76403e68 ">To create filter conditions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76403e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. In the SOQL Filter Condition field of the Object Metadata Cache Configuration record, under Simple Editor, click **Add Condition**.
2. Complete the fields for the condition.
    1. Select a field.
    2. Select an operator.
    3. Select the value type: string to enter a value directly, or variable to retrieve context-specific data.
    4. Enter a value for the condition.
        
        Make sure strings and IDs are enclosed in single quotes.
3. If required, add more conditions.
4. Select a logical operator for the condition.
    - All of the conditions are met (AND)
    - Any of the conditions are met (OR)
    - Customize the logic (for example, 1 OR 2 AND 3)
5. Click **Add SOQL Expression**.
6. Save your changes.