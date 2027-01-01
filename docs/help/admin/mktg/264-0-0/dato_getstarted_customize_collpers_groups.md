---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8525e2fe0d0898d3cdb781b7458c39d75276ea702e87d8a7ff0e00945c6f29e6
title: Collection Permissions for User Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_customize_collpers_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_customize_collpers_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9393d8b037dc1e501f252387ff9a8b7e1bed69e9920a50e26335abbe11bf5e1
description: You can apply collection permissions to a user group. If the group includes users with different user roles, such as admins, power users, and viewers, the collection permissions don’t extend the individual user role permissions.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Collection Permissions for User Groups

You can apply collection permissions to a user group. If the group includes users with different user roles, such as admins, power users, and viewers, the collection permissions don’t extend the individual user role permissions.

For example, if you give Edit permissions to a user group that includes viewers, those viewers can only view the collection and not edit it. Similarly, if you set Restricted permission to a user group that includes admins, they can still edit the collection.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40652e43">User Role</th>
          <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d40652e46">Collection Permissions for User Groups</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e43 ">&nbsp;</td>

          <td data-label="Collection Permissions for User Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">
            <strong>Restricted </strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">
            <strong>View</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">
            <strong>Edit</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e43 ">
            <strong>Admin</strong>
          </td>

          <td data-label="Collection Permissions for User Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">Can View and Edit collection</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">Can View and Edit collection</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">Can View and Edit collection</td>

        </tr>
        <tr class="">
          <td data-label="User Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e43 ">
            <strong>Power User</strong>
          </td>

          <td data-label="Collection Permissions for User Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">Can’t access collection</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">Can view collection</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">Can edit collection</td>

        </tr>
        <tr class="">
          <td data-label="User Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e43 ">
            <strong>Viewer</strong>
          </td>

          <td data-label="Collection Permissions for User Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">Can’t access collection</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">Can view collection</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40652e46 ">Can’t edit, but can view collection</td>

        </tr>
      </tbody>
    </table>

- **[Set Collection Permissions for User Groups](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_customize_collperms_groups_set.htm&release=264.0.0&type=5)**  
    Manage user group access to your collections.