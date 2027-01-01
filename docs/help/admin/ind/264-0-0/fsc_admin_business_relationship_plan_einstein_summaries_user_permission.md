---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 142b3e80675e640a32ff59621fe55eebc5eff7356d6899c327273a4bd68f8311
title: Assign Business Relationship Plan AI Permissions to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_einstein_summaries_user_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_einstein_summaries_user_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a02c0dc8be416be7deae688a549dc49f518e5524ad3598a1152856f6825ba25
description: To use the AI-powered summarization in the Business Relationship Plan, assign relevant permissions to your users.
products:
  - Financial Services
release: "264"
---
# Assign Business Relationship Plan AI Permissions to Users

To use the AI-powered summarization in the Business Relationship Plan, assign relevant permissions to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have FSC Sales &amp; Service license or the FSC Sales license and Einstein for Sales Add-On enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213120e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e60 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e60 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e60 ">To set field-level security and to edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e60 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign permission sets.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click a user’s name.
    3. In Permission Set Assignments, click **Edit Assignments**.
    4. From Available Permission Sets, select and add FSC Sales, FSC Sales Einstein, Omnistudio User, and Prompt Template User permission sets.
    5. Save your changes.
2. Assign object permissions to your relationship managers.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click the profile that you're editing.
    3. Click Edit.
    4. Under Standard Object Permissions, locate the Generative AI Prompt Templates object and select **View All Records** permission.
    5. Save your changes.
3. Update field-level security.
    1. From Setup, in the Quick Find box, enter Object Manager, and then select  **Object Manager**.
    2. Locate each object listed in the table and click **Fields & Relationships**. Then for each object and field, update the field-level security for all the profiles that use Business Relationship Plan AI.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213120e248">OBJECT</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213120e251">FIELD</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213120e254">FIELD-LEVEL SECURITY</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e248 ">Account Plan</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e251 ">Relationship Summary</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e254 ">For the profiles that use Business Relationship Plan AI, select
                      <strong class="uicontrol">Visible</strong>
                      and deselect
                      <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e248 ">Interaction</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e251 ">Account Plan Objective</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e254 ">For the profiles that use Business Relationship Plan AI, select
                      <strong class="uicontrol">Visible</strong> and deselect <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="OBJECT" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d213120e248 ">Account Plan Objective</td>

                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e251 ">Last Interaction Summary Generation Date</td>

                    <td data-label="FIELD-LEVEL SECURITY" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d213120e254 ">For the profiles that use Business Relationship Plan AI, select
                      <strong class="uicontrol">Visible</strong> and deselect <strong class="uicontrol">Read-Only</strong>.
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d213120e251 ">Objective Interaction Summary</td>

                  </tr>
                </tbody>
              </table>
4. Assign permission to use flows.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click **Edit** for the user profile that you want to give flow access to.
    3. Under General User Permissions, select **Manage Flows** and **Run Flows**.
    4. Save your changes.