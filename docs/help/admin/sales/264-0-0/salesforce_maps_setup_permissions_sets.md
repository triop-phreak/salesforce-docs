---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 664492f441f87dbd0e2319d836ce3fe125b25d85e07354835237368e8edf3a2b
title: Give Users Access to Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_permissions_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_permissions_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbc6c4c45e1d1f81c7b2c544a149acb575aa8c68638ef8bdab61cb5d26ac166e
description: Give your users access to Salesforce Maps by assigning permission set licenses, permission sets, and permission groups.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Give Users Access to Salesforce Maps

Give your users access to Salesforce Maps by assigning permission set licenses, permission sets, and permission groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6660e78">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6660e78 ">To assign permission sets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6660e78 ">Assign Permission Sets</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6660e78 ">To configure permission groups:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6660e78 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

After you install Salesforce Maps, give users access before they configure or use it. Users must have the correct platform-level permission set licenses and be assigned to a Salesforce Maps permission group. The permission group controls what users can do with Maps, such as edit fields or export data, and which buttons they see.

To give users access, [assign permission set licenses and permission sets](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_permissions_sets_assign.htm&release=264.0.0&type=5 "Enable the Maps permission set licenses on each user, and then assign the matching permission set so your users can access the Maps products you purchased."), and then [create and assign a Salesforce Maps permission group](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_permission_groups_manage.htm&release=264.0.0&type=5 "A permission group defines what users can do inside Maps, such as edit fields, export data, or create data layers. Create a group and assign it to your users.").

For guidance on choosing between default and custom permission sets, see [Choosing Between Default and Custom Permission Sets](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_permissions_sets_considerations.htm&release=264.0.0&type=5 "Salesforce strongly recommends using the default permission sets for most orgs. Salesforce automatically updates default permission sets with every release, so your users always have access to new features without admin intervention.").

- **[Assign Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_permissions_sets_assign.htm&release=264.0.0&type=5)**  
    Enable the Maps permission set licenses on each user, and then assign the matching permission set so your users can access the Maps products you purchased.
- **[Create and Assign Salesforce Maps Permission Groups](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_permission_groups_manage.htm&release=264.0.0&type=5)**  
    A permission group defines what users can do inside Maps, such as edit fields, export data, or create data layers. Create a group and assign it to your users.
- **[Default vs. Custom Permission Sets for Salesforce Maps](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_permissions_sets_considerations.htm&release=264.0.0&type=5)**  
    Salesforce strongly recommends using the default permission sets for most orgs. Salesforce automatically updates default permission sets with every release, so your users always have access to new features without admin intervention.