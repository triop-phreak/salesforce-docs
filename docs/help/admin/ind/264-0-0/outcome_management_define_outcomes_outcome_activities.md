---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c083db8e9273f149ed976c43ab97e063dac79f647894e2c1e0046d1051ed99c8
title: Define Outcomes and Outcome Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outcome_management_define_outcomes_outcome_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outcome_management_define_outcomes_outcome_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40fc1bd97ce5b445d03a12effb65e453a288ffd71efdd25282e8bdc20d815adf
description: Add outcomes to track the changes that you expect to see. Use outcome activities to connect outcomes to the efforts, such as programs, benefits, or care plans, that contribute to the desired end goal.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Define Outcomes and Outcome Activities

Add outcomes to track the changes that you expect to see. Use outcome activities to connect outcomes to the efforts, such as programs, benefits, or care plans, that contribute to the desired end goal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Energy and Utilities Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2345e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2345e61 ">To use Outcome Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2345e61 ">
              <p>Outcome Management permission set </p>
              <p>OR</p>
              <p>Manage Outcomes system
                permission</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them."> Learn more about these permissions.</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2345e61 ">To connect to programs or benefits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2345e61 ">
              <p>Program and Benefit Management Access permission set </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Allows internal org
                users to access Programs, Benefits, and Goal objects and features system
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Outcome Management app, select **Outcomes** from the navigation menu.
2. Click **New**.
3. Enter a **Name** that describes the outcome.
4. Select a **Status**.
5. If needed, select an **Intended Direction** and a **Term**.
6. Save your work.
7. Connect the outcome to a record that you expect to drive the change by going to the outcome’s related lists.
8. In the Outcome Activities related list, click **New**.
9. Name the outcome activity.
10. Select a **Type**.
    
    For example, Program.
11. Enter the record that you want to track in the lookup field that matches what you selected in the Type field.
    
    For example, if you selected Program as the Type, use the Program field to look up and connect to the program that you want to measure.
12. Save your work and continue adding outcome activities as needed.