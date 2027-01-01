---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 636a4e6c38c37b027f9e0b4a05862dd520280a30f5f243dcd9c67d90624d3b92
title: Set Up User Groups for Care Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_orchestration_user_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_orchestration_user_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ad1e3f266e07fee88302be28547c218d51e9d88ccce11444b01f19f35274fa8
description: Help your care team perform therapy tasks faster by assigning assessment or digital verification tasks to a user group rather than a single user. With user groups you can configure more than one user in a role, such as a doctor or clinician, who can perform the same task. For example, you can select user groups as designated verifiers in electronic signature trails. Any user in the user group can sign the digital verification record.
products:
  - Life Sciences
release: "264"
---
# Set Up User Groups for Care Teams

Help your care team perform therapy tasks faster by assigning assessment or digital verification tasks to a user group rather than a single user. With user groups you can configure more than one user in a role, such as a doctor or clinician, who can perform the same task. For example, you can select user groups as designated verifiers in electronic signature trails. Any user in the user group can sign the digital verification record.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d203806e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203806e66 ">To access the Advanced Therapy Management app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203806e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Public Groups, and then select **Public Groups**.
2. Click **New**.
3. For Search, select **Users**.
4. Select the members you want to add to the user group. Drag members from the Available Members to the Selected Members column.
5. Save your changes.