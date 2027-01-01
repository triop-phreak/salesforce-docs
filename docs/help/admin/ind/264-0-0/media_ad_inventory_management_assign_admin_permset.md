---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5573bb4e0e065ff3bc0b841c7d4b41b036815200572acb0c01b4c07fdd985c8
title: Assign Permissions to System Admins for Advertising Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_assign_admin_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_assign_admin_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d5e9b2493f254db9ccf529587ad376e46b7f70448b52fc7806f27f1909cbac6
description: Assign admins the permissions that they require to set up inventory management, add products, manage picklist values and page layouts, and activate preconfigured flows.
products:
  - Media
release: "264"
---
# Assign Permissions to System Admins for Advertising Inventory Management

Assign admins the permissions that they require to set up inventory management, add products, manage picklist values and page layouts, and activate preconfigured flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75880e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e62 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e62 ">
              <p>Manage Profiles and Permission Sets </p>
              <p>AND</p>
              <p>Assign Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Admins with the System Administrator profile or a cloned version of it have default access to set up and manage a Salesforce instance. Here's a list of system permissions that admins with a custom profile need to set up Advertising Inventory Management:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75880e115">Permission Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75880e118">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75880e121">Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75880e124">Business Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e115 ">System Permission</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e118 ">View Set Up and Configuration</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e121 ">Provides users access to set up a Salesforce instance. </td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e124 ">Admins can access Setup in the org. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e115 ">Permission Set</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e118 ">Customize Application</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e121 ">Provides users access to set up features and change settings. </td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e124 ">Admins can set up inventory calendar, set up opportunity teams, edit page layouts, and
              manage object changes. </td>

          </tr>
          <tr class="">
            <td data-label="Permission Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d75880e115 ">Permission Set</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e118 ">
              <p style="margin-bottom:0;">Media Cloud Base User (For Media Cloud- Growth)</p>
            </td>

            <td data-label="Use" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d75880e121 ">Provides users access to Media Cloud objects.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d75880e124 ">Admins can set up the default preferences for the inventory
              management.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75880e118 ">Media Cloud Designer (For Media Cloud- Advanced)</td>

          </tr>
        </tbody>
      </table>

1. Assign system permissions to admins by using a custom permission. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
2. Assign the Media Cloud Designer permission set to system admins. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).