---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f97e42686a9400e769250c397f43469efabb759a669c42e2721bef5443591ea6
title: Assign Tax and Revenue Permissions to Internal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_tr_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_tr_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db84a73e1217611ce6946975a03c31b3bc8a1bdb548221714c80037ca825326b
description: Confirm that internal admins have Customize Application, and assign Data Cloud Architect to users who configure Data 360.
products:
  - Public Sector
release: "264"
---
# Assign Tax and Revenue Permissions to Internal Users

Confirm that internal admins have Customize Application, and assign Data Cloud Architect to users who configure Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117139e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117139e60 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117139e60 ">Manage Profiles and permission sets AND Assign permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117139e60 ">To turn on Tax and Revenue Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117139e60 ">Customize Application AND Modify All Data permissions</td>

          </tr>
        </tbody>
      </table>

Admins can turn on Tax and Revenue Management when their profile includes Customize Application. Users who set up Data 360 also need the Data Cloud Architect permission set.

1. Confirm that each admin user's profile includes the Customize Application and Modify All Data permissions.
    
    The System Administrator profile includes this permission. A standard user profile doesn't. Without Customize Application, the user can't turn on Tax and Revenue Management.
    
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Find **Customize Application** and **Modify All Data**, and assign them to the appropriate users.
2. For users who configure Data 360, such as creating data streams, identity resolution rules, or data governance policies, also assign the DataCloudArchitect permission set.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Find **DataCloudArchitect**, and assign it to the appropriate users.

To assign permissions to taxpayer portal users, create the taxpayer portal site first, and then [Assign Permissions to Taxpayer Portal Users](https://help.salesforce.com/s/articleView?id=ind.aps_tr_assign_portal_permissions.htm&release=264.0.0&type=5 "Assign the permission set license and permission sets that taxpayer community users need to access the taxpayer portal.").