---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f516dd2a19d2a9ead1bd52e49e5c61f56765da35bec9c484584ea5d70f6e5594
title: Assign Business Rules Engine Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_permissions_business_rules_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_permissions_business_rules_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8898559b23b0470b052933673d828a22afb7c762717180585d525d497dd5d92c
description: Assign your users the permissions needed to configure a record alerts expression.
products:
  - Manufacturing
release: "264"
---
# Assign Business Rules Engine Permissions

Assign your users the permissions needed to configure a record alerts expression.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3189e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3189e65 ">To configure a Record Alert Expression Set using the Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3189e65 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>Access Record Alerts for Business Rules
                Engine</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Industries Service Excellence</p>
            </td>

          </tr>
        </tbody>
      </table>

Access Record Alerts for Business Rules Engine permission is disabled by default on all permission sets. Before assigning a permission set to a user, clone a permission set and enable the Access Record Alerts for Business Rules Engine permission.

1. Create a permission set to let users access record alerts for business rules engine.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Next to the Industries Service Excellence permissions set, click **Clone**.
    3. Enter a label for your permission set and an optional description.
    4. Clear the API name field and then tab to the next field, so the API name fills in automatically, and click **Save**.
    5. In the Permission Sets list, click your permission set, and click **System Permissions**.
    6. Click **Edit**, and enable Permission Access Record Alerts for Business Rules Engine.
    7. Click **Save**.
2. Assign the permission set to users.
    1. In the Permission Sets list, click your permission set, and click **Manage Assignments**.
    2. Click **Add Assignments**, and select the users that you want to assign the permission set to.
    3. Click **Assign**.
3. Assign the Rule Engine Designer permission set to let users create, edit, delete, and activate expression sets.
    1. In the Permission Sets list, click the **Rule Engine Designer** permission set, and click **Manage Assignments**.
    2. Click **Add Assignments**, and select the users that you want to assign the permission set to.
    3. Click **Assign**.