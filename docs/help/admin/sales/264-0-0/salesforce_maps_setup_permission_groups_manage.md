---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1116bebf504701df890cadc3ac6762469a411f61610153f45fb3187b7d156341
title: Create and Assign Salesforce Maps Permission Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_permission_groups_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_permission_groups_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da64a2e1de29b3df0ab45826b0daac9307f6ec38d8ec54ad229cc5d22e0ac690
description: A permission group defines what users can do inside Maps, such as edit fields, export data, or create data layers. Create a group and assign it to your users.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Create and Assign Salesforce Maps Permission Groups

A permission group defines what users can do inside Maps, such as edit fields, export data, or create data layers. Create a group and assign it to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3653e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3653e74 ">To configure permission groups:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3653e74 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Find the Salesforce Maps package, and then click **Configure**.
3. Select **Permission Groups > New**.
4. Give the permission group a name, enter a description, and then save.
5. Add permissions to the permission group.
    1. Click **Edit**.
    2. Select the permissions that you want to include.
    3. Assign users and profiles.
    4. Select a button set.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_warning.png)

Warning Assign **Folder Administrator** only to users who require org-wide folder administration. The Folder Administrator permission grants full access to the entire folder structure, including user folders, and it's a common source of unintended data exposure.