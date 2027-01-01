---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77d6009236285f9a0748cddae45d771a85db691bcba81dba11cb71a98bbf9cf1
title: Add a Template Assignment to a Goal Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_goal_definition_template_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_goal_definition_template_assignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 878d9848f7e261e63f25fe5ba1cb523d837e36a59f505deb2e5ff1d5a350392f
description: To use an action plan template for a specific goal, create an Action Plan Template Assignment record.
products:
  - Life Sciences
release: "264"
---
# Add a Template Assignment to a Goal Definition

To use an action plan template for a specific goal, create an Action Plan Template Assignment record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144126e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144126e68 ">To associate an action plan template assignments with a goal definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144126e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Add the template to a goal definition for both account plans and territory plans.

1. From the App Launcher, find and select **Action Plan Template Assignment**.
2. Click **New**.
3. For Associated Object, select the Goal Definition record that you want to associate with the action plan template.
4. Select an action plan template version.
    
    To filter templates by status, create a lookup filter. See [Create a Lookup Filter for Action Plan Template Versions](https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_template_assignment_lookup_filter.htm&release=264.0.0&type=5 "To find relevant action plan template versions to assign to a goal definition, create a lookup filter for the Action Plan Template Assignment's Action Plan Template Version field. When you search for an action plan template version to assign to a Goal Definition record, this setting ensures that you only see the template versions that match the filter criteria you define.").
5. Save your changes.