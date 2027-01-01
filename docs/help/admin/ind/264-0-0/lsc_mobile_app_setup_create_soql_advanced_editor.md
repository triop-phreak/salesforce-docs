---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 721ccffb4d988c3aca32584e6dad0310cbdb830796b6ff4e46f116272ba8605c
title: Create SOQL Filter Condition Using Advanced Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_setup_create_soql_advanced_editor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_soql_advanced_editor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5239332c164565fb72dbacefe95145f112c9ff50770f1ccf9008104f6aae669
description: Use the Advanced Editor to create SOQL filter conditions for object data by directly typing your filter logic. The Advanced Editor also supports dynamic variables and enables you to test your SOQL condition before saving.
products:
  - Life Sciences
release: "264"
---
# Create SOQL Filter Condition Using Advanced Editor

Use the Advanced Editor to create SOQL filter conditions for object data by directly typing your filter logic. The Advanced Editor also supports dynamic variables and enables you to test your SOQL condition before saving.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d241898e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241898e68 ">To create filter conditions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241898e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. In the SOQL Filter Condition field of the Object Metadata Cache Configuration record, under Advanced Editor, enter the SOQL query.
    
    Make sure strings and IDs are enclosed in single quotes.
2. From the Insert dropdown, select a variable to insert in the SOQL query.
3. To test the SOQL query, click **Test SOQL**.
4. Save your changes.