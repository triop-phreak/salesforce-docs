---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5b393c605b476a911638652f5001076074a233a80f04189436de5452ed7a7e4
title: Assign Permissions for Financial Plan, Financial Goal and Related Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_goal_object_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_goal_object_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df27b0617cf580d48cca4ecee7eff854cbca84555581093f73e6484380ad5843
description: Make sure that users have access to Financial Goal, Financial Plan, and Account objects. You can assign access to Advisor, Personal Banker, or custom profiles.
products:
  - Financial Services
release: "264"
---
# Assign Permissions for Financial Plan, Financial Goal and Related Objects

Make sure that users have access to Financial Goal, Financial Plan, and Account objects. You can assign access to Advisor, Personal Banker, or custom profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108770e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108770e72 ">To use financial plans and goals, OmniScript, Data Mappers, FlexCards, and Integration
              Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108770e72 ">
              <p dir="ltr">Financial Services Cloud Extensions OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User OR OmniStudio Admin permissions set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **Edit** for the profile that you want to edit.
3. In the Custom Tab Settings, select tab visibility for these objects:
    
    - Financial Goal
    - Financial Plan
    - Account
4. Under Standard Object Permissions, for Financial Goal, Financial Plan, and Account, select these access levels:
    
    - Read
    - Create
    - Edit
    - Delete
    - View All Records
    - Modify All Records
5. Under Custom Object Permissions, select these access levels for Financial Goal, Financial Account, Financial Goal Fundings, Financial Goal Parties, Financial Account Roles, and Account Contact Relation:
    
    - Read
    - Create
    - Edit
    - Delete
6. Save your changes.