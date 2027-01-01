---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d0211aa1d4160fa391a66bb9bd0041d83418a14be2f369c346aa9a1613217f3
title: Assign Permission Set Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_assign_per_set_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_assign_per_set_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c76da87a68cc0945e0be030aa76be30f4839e19a4dad3c2a80b52c39e01cfad
description: Permission set licenses give study managers and site investigators access to the Site Management features. Make sure that you assign the required permission set licenses to users to help them use the features.
products:
  - Life Sciences
release: "264"
---
# Assign Permission Set Licenses

Permission set licenses give study managers and site investigators access to the Site Management features. Make sure that you assign the required permission set licenses to users to help them use the features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43405e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43405e55 ">To assign permission set licenses:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43405e55 ">Manage Users</td>
          </tr>
        </tbody>
      </table>

Site Management users require these permission set licenses to the feature:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d43405e70">ROLE</th>
          <th class="slds-cell-wrap" scope="col" id="d43405e73">PERMISSION SET LICENSE</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="ROLE" headers="d43405e70">Study Manager</td>
          <td class="slds-cell-wrap" data-label="PERMISSION SET LICENSE" headers="d43405e73">
            <ul>
              <li>Context Service Runtime</li>

              <li>Criteria-Based Search and Filter</li>

              <li>Document Checklist</li>

              <li>Health Cloud Starter</li>

              <li>Natural Language Processing (NLP) Service</li>

              <li>Omnistudio Admin</li>

              <li>Omnistudio User: You can see two permission sets with this name. Assign both.</li>

              <li>Prompt Template User</li>

              <li>Scoring Framework User</li>

              <li>Study Manager for Site Management</li>

              <li>Life Sciences Site Management Summarization</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="ROLE" headers="d43405e70">Site Investigator</td>
          <td class="slds-cell-wrap" data-label="PERMISSION SET LICENSE" headers="d43405e73">
            <ul>
              <li>Omnistudio User: You can see two permission sets with this name. Assign both.</li>

              <li>Site Management Investigator for Experience Cloud</li>

              <li>Life Sciences Site Management Summarization</li>

            </ul>
          </td>
        </tr>
      </tbody></table>

1. From Setup, in the Quick Find box, enter Users and select it.
2. Click the user and on the user setup page, click **Permission Set Assignments**.
3. Click **Edit Assignments** next to Permission Set Assignments.
4. From the Available Permission Sets column, move the permission set licenses to the Enabled Permission Sets column.

#### See Also

- [_Salesforce Help_: Assign Permission Sets for Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_assign_life_sciences_perm_sets_and_licenses.htm&language=en_US)