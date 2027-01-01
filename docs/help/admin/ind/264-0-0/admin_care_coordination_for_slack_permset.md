---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2115f3d2f683c6fe7a236b5cdba561f86cc4cf7cd7af5a944da95009adc48347
title: Create and Assign a Care Coordination for Slack Permission Set to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_coordination_for_slack_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99f9e081064ccd38266ce02a014582913a07e153da784f4688e64d4b879d09ab
description: You and your users need a permission set with the Connect Salesforce with Slack system permission to use Care Coordination for Slack. Because we don’t ship a permission set with that permission out-of-the-box, you have to create a custom permission set and assign it to your users and yourself.
products:
  - Health
release: "264"
---
# Create and Assign a Care Coordination for Slack Permission Set to Users

You and your users need a permission set with the Connect Salesforce with Slack system permission to use Care Coordination for Slack. Because we don’t ship a permission set with that permission out-of-the-box, you have to create a custom permission set and assign it to your users and yourself.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54838e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d54838e60 ">To manage permissions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54838e60 ">Manage Profiles and Permission Sets </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54838e60 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, from Setup, enter Permission Sets in the Quick Find box and then select **Permission Sets**.
2. Click **New**.
3. Enter a label, API name, and description for your permission set and save it.
4. Click **System Permissions**.
5. Click **Edit**.
6. Find and select the **Connect Salesforce with Slack** system permission and save your change.
7. Click **Save** on the confirmation screen.
8. Click **Manage Assignments**.
9. Click **Add Assignments**.
10. Select all your care coordinator users and yourself, and assign the permission set.
11. Click **Done**.