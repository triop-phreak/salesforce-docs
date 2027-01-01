---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f639f8e703aff0e13d05d157318db0cf9e8ed433e3b01451ae1178921e2e006
title: Delegate Interventions to Care Team Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_assign_interventions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_assign_interventions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdd46c81fd578db84e8e67b492a96d6a2bc7bf34842c3c235c253069ef9ec94d
description: When you manually add interventions to care plans, you also specify who’s responsible for those interventions. However, the interventions created by the Integrated Care Management work flow are automatically assigned to you. You can delegate those interventions to care team members from the Action Plans page.
products:
  - Health
release: "264"
---
# Delegate Interventions to Care Team Members

When you manually add interventions to care plans, you also specify who’s responsible for those interventions. However, the interventions created by the Integrated Care Management work flow are automatically assigned to you. You can delegate those interventions to care team members from the Action Plans page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d219877e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d219877e69 ">To assign interventions to care team members</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219877e69 ">Read permission for Action Plans</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219877e69 ">Edit permission for Tasks</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219877e69 ">Read and View All Records permission for User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Action Plans**.
2. Select the action plan with the interventions that you want to delegate.
3. In the Tasks list, edit the intervention that you want to delegate.
4. Clear the value in the **Assigned To** field and select the user you want to assign that intervention to.
5. Save your changes.

Now that you’ve delegated the appropriate tasks to your patient or member’s care team, let’s see how you can mark the tasks still assigned to you as complete.