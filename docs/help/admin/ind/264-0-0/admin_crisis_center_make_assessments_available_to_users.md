---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 007910191b53dc9b79a4940d27a700aceb363f9f170bc15be7622ea3ad8f4330
title: Make Assessments Available to Crisis Support Center Management Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_crisis_center_make_assessments_available_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_make_assessments_available_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fff5a4492065a9d4182a5d0fa83a61a3d582c9b31243895bbafdf8161e1e2dc
description: Grant users the required access and permissions to use assessments. Add the Assessments related list to the Case page layout so counselors can quickly find completed and ongoing assessments associated with a case. Configure an Action Launcher deployment with assessments and place the component in a case record page.
products:
  - Health
release: "264"
---
# Make Assessments Available to Crisis Support Center Management Users

Grant users the required access and permissions to use assessments. Add the Assessments related list to the Case page layout so counselors can quickly find completed and ongoing assessments associated with a case. Configure an Action Launcher deployment with assessments and place the component in a case record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74168e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74168e66 ">To use the Crisis Support Center Management app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74168e66 ">Manage Crisis Support Center Management App</td>

          </tr>
        </tbody>
      </table>

1. Assign users and create a permission that enables users to view and complete assessments. See [Give Users Access to Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_assessments_create_an_assessments_permission_set.htm&release=264.0.0&type=5 "Create a permission set that enables users to view and complete an assessment.").
2. To make it easier for users to find ongoing and completed assessments related to a case, add the Assessments related list to the Case page layout.
    1. From Setup, go to the **Object Manager** tab.
    2. Click **Case**, and then select **Case Page Layout**.
    3. Click **Case Layout** or the layout you want to update.
    4. Drag the Assessments related list onto the page layout.
    5. Save your changes.
3. Configure an Action launcher deployment with assessments so that users can easily access frequently used assessments from a case record page. See [Configure an Action Launcher Deployment in Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_configure_action_launcher.htm&release=264.0.0&type=5 "Add quick actions, flows, and Omniscripts to an Action Launcher in the Crisis Support Center Management app. Then, make the component available to users by adding it to a Lightning record page.").