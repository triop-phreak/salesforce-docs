---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c59944a3c0f8c49efa64da0bd430525cf6cbd6e79ea6dd393ace7e9649f4aa04
title: Configure the Dynamic Actions for Unified Health Scoring Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_component_dynamic_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_component_dynamic_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 272223e4ead17b364f3d287f3b00ad710398c832583434d622b034f8eb6a7d0a
description: Place the Dynamic Actions for Unified Health Scoring component on an Account, Lead, or Contact record page. Then, configure actions and their visibility rules.
products:
  - Health
release: "264"
---
# Configure the Dynamic Actions for Unified Health Scoring Component

Place the Dynamic Actions for Unified Health Scoring component on an Account, Lead, or Contact record page. Then, configure actions and their visibility rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46800e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46800e60 ">To update pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46800e60 ">Health Cloud Admin</td>

          </tr>
        </tbody>
      </table>

For example, you could configure an action to give a patient a call when their Medication Adherence score falls below certain levels.

1. In the Lightning App Builder, open or create an Account, Contact, or Lead record page.
2. Place the **Dynamic Actions for Unified Health Scoring** component on the page.
3. Select the component.
4. Click **Add Action**.
5. In the Actions field, select an action.
    
    You see the actions that are available for the object type. If you want more actions, create a custom Quick Action.
6. Click **Add Filter**.
7. Define the logic that determines whether an action is visible or not.
8. Click **Done**.
9. To include more filters, click **Add Filter** again.
10. When you’re finished adding filters for the action, click **Done**.
11. When you’re finished adding required actions in the component, save your changes.

#### See Also

- [_Extend Salesforce with Clicks, Not Code_: Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&type=5&language=en_US)