---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 851526bf6c906f3ecb0c99979903af43be0a12d3221f4dce2dfb7a3f577c0052
title: Create Parameters While Designing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_parameter_inline.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_parameter_inline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc27415f82fc4b5d1023683d4da779ebf87f81c5245fe75679686daa28c1fe00
description: Create parameters while adding conditions and actions to loyalty program process rules on the Rules Builder.
products:
  - Loyalty Management
release: "264"
---
# Create Parameters While Designing Rules

Create parameters while adding conditions and actions to loyalty program process rules on the Rules Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77311e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77311e70 ">To create parameters on the Rules Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77311e70 ">
              <p>Loyalty Management permission set</p>
              <p>AND</p>
              <p>Edit access on Loyalty Program and other required objects</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

While defining a step on the Rules Builder, create a parameter to store the value of a condition's resource or an action's output. The parameter automatically inherits the type and data type of the field whose value that parameter stores. For example, if you create a parameter to store the value of a Date type field, the parameter's type is selected as Variable and data type as Date.

1. To select a parameter, from the field of a condition or action, click the dropdown list.
2. Click **New Parameter**.
3. Define the parameter, and then save your changes.

The parameter is automatically selected to store the value of the field.