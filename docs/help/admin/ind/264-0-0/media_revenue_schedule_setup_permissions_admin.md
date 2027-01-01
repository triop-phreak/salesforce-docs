---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 716111967e2d4ee4136f3ddfb517218ddf96084b4d37f1ff1e47dbff491b1bf2
title: Assign Permissions to System Admins for Revenue Schedules for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_setup_permissions_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_setup_permissions_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 020a3591fc699611a8fe76f7763ed9866e526338ec74b5d465208f4f7dc4196d
description: Assign admins the permissions that they require to set up revenue schedules, add opportunity teams, manage picklist values and page layouts, set default revenue schedule preferences, and activate preconfigured flows.
products:
  - Media
release: "264"
---
# Assign Permissions to System Admins for Revenue Schedules for Media

Assign admins the permissions that they require to set up revenue schedules, add opportunity teams, manage picklist values and page layouts, set default revenue schedule preferences, and activate preconfigured flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63718e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e61 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e61 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Admins who are assigned the System Administrator profile or a clone of the System Administrator profile by default have access to set up and manage a Salesforce instance. Here are the list of system permissions that admins who are assigned a custom profile require to set up Revenue Schedules for Media:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63718e116">Permission Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63718e119">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63718e122">Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63718e125">Business Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d63718e116 ">System permission</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e119 ">View Set Up and Configuration</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e122 ">Provides users access to set up a Salesforce instance.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e125 ">Admins can access Setup in the org.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e119 ">Customize Application</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e122 ">Provides users access to set up features and change settings.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e125 ">Admins can set up revenue scheduling, set up opportunity teams, edit page
              layouts, and manage object changes.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e119 ">Manage Flows</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e122 ">Provides users access to create flows.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e125 ">Admins can activate the preconfigured flows provided with Revenue Schedules for
              Media.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e116 ">Permission set</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e119 ">Media Cloud Designer</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e122 ">Provides users access to Media Cloud objects.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d63718e125 ">Admins can set up the default preferences for the Revenue Schedule
              component.</td>

          </tr>
        </tbody>
      </table>

1. Assign system permissions to admins using a custom permission set.
    
    See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US).
2. Assign the Media Cloud Designer permission set to system admins.
    
    See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).