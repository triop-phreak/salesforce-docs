---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fe1d7d93ea774412ec8875352fa28b53df8b6fe22b20bfc55be8b1fb7eee002
title: Assign Permissions for Application Action Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_appliaction_action_item_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_appliaction_action_item_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54331234596c233aa51690bb72f2f4a88b139d0d51285d2dba3049d4edcfc769
description: Assign the Digital Lending, Compliant Data Sharing, and Run Flows permissions.
products:
  - Financial Services
release: "264"
---
# Assign Permissions for Application Action Items

Assign the Digital Lending, Compliant Data Sharing, and Run Flows permissions.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d200289e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200289e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200289e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200289e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200289e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200289e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200289e69 ">Use Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200289e69 ">To run Salesforce Flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200289e69 ">Run Flows General User Permission</td>

          </tr>
        </tbody>
      </table>

1. Assign Digital Lending permission sets to users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click the **Digital Lending** permission set.
    3. Click **Manage Assignments**, and then click **Add Assignments**.
    4. Select the users who need access to the feature, and then click **Assign**.
2. Set up Compliant Data Sharing.
    1. [Manage participant roles](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_manage_roles.htm&type=5&language=en_US).
    2. [Configure page layouts for Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_configure_page_layouts.htm&type=5&language=en_US).
    3. [Manage users in Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_manage_users.htm&type=5&language=en_US).
3. Assign the Run Flows general user permission.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click a profile.
    3. Click **Edit**.
    4. In General User Permissions, select **Run Flows**.
    5. Save your changes.

#### See Also

- [_Salesforce Help_: Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds.htm&type=5&language=en_US)