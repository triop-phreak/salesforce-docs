---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4342f8ea33f09fb64d878ebba41022a0ee1229491625a687a8aae36ba73edd2e
title: Set Up Asset Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_asset_management_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_asset_management_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bafb343e7c05690d31f4c0051c1cf48769703c418fceb4984bc5273f600e95d3
description: To use Asset Management, a Salesforce admin must first enable the feature and provide users with the required permissions.
products:
  - Public Sector
release: "264"
---
# Set Up Asset Management

To use Asset Management, a Salesforce admin must first enable the feature and provide users with the required permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d102911e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102911e60 ">To enable Asset Management settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102911e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102911e60 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102911e60 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. Enable Asset Management
    1. From Setup, in the Quick Find box, enter Asset Management Settings, and then select **Asset Management Settings**.
    2. Turn on **Asset Management**.
2. Assign Permissions to Users
    
    Give users the permissions they need to complete their asset management tasks.
    
    Assign this permission set to internal users who work with asset records, such as Salesforce admins, asset managers, and investigators:
    
    - Asset management for Public Sector

**See Also**: [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.")