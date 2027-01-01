---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2be0d6c39fe77b37d55fb7c6ff408899d1f5a4ab0479cc4b29ab55ac19027117
title: Find Out Which Territories an Assignment Rule Applies To
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_find_territories_for_a_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_find_territories_for_a_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 112e7ab67ab8bfcb85fba3b7aaa204c5b50c29291b3354b13a3db1314fd26b3f
description: Identify which territories a single account assignment rule applies to.
products:
  - Sales Cloud
release: "264"
---
# Find Out Which Territories an Assignment Rule Applies To

Identify which territories a single account assignment rule applies to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75753e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75753e72 ">To view assignment rule details:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75753e72 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Territories</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Territory Models in the Quick Find box, then select **Territory Models** to view a list of your organization’s territory models.
2. Find the model in which the rule operates and click **View Rules** to see a list of all the rules associated to the model and its territories.
3. Click the rule name and look for the territories it applies to in the Assigned Territories related list.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")