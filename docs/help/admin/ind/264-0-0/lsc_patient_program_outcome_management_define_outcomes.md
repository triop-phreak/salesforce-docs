---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0a4f309a61281688001c310e30a65aac31fe2c1e92e3d8a4f9b4f89ac460fc4
title: Define Outcomes and Outcome Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_patient_program_outcome_management_define_outcomes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_define_outcomes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42a7b0c73b5f13daafbb99cbc810262055dd41edda2d0baceeb13a655b584df5
description: Add outcomes to track the changes that you expect to see in care program enrollees and ultimately at a care program level. Use outcome activities to connect outcomes to the efforts, such as care programs or care program enrollees, that contribute to the end goal.
products:
  - Life Sciences
release: "264"
---
# Define Outcomes and Outcome Activities

Add outcomes to track the changes that you expect to see in care program enrollees and ultimately at a care program level. Use outcome activities to connect outcomes to the efforts, such as care programs or care program enrollees, that contribute to the end goal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23002e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23002e66 ">To create an outcome:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23002e66 ">Patient Program Outcome Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23002e66 ">To create an outcome activity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23002e66 ">Patient Program Outcome Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Outcomes**.
2. Click **New**.
3. Enter a name that describes the outcome.
4. Select the status.
5. If needed, select the intended direction and term, and enter a description.
6. Save your work.
7. In the Outcome Activities related list, click **New**.
8. Name the outcome activity.
9. Select the type.
    
    For example, the Care Program.
10. Enter the record that you want to track in the lookup field that matches what you selected in the Type field.
    
    For example, if you selected Care Program as the type, use the Care Program field to look up and connect to the care program that you want to measure.
11. Save your work.
12. Similarly, add other outcome activities as needed.