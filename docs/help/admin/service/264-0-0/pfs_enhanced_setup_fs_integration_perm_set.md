---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72cd118e8e177c84e3c743475e6b1f7b07cb30fc4485ae0cf71a9b5fc935ecfe
title: Create the Field Service Integration Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_enhanced_setup_fs_integration_perm_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_setup_fs_integration_perm_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88ce242f541f0c75e737ca1cd921a0af3d8936d13ae7ed4c5da14670ba2cf48b
description: Create or update the Field Service Integration permission set to access the object attributes. The Field Service Integration permission set lets users manage permissions needed for optimization and scheduling services related to Enhanced Scheduling and Optimization and service appointment bundling.
products:
  - Field Service
release: "264"
---
# Create the Field Service Integration Permission Set

Create or update the Field Service Integration permission set to access the object attributes. The Field Service Integration permission set lets users manage permissions needed for optimization and scheduling services related to Enhanced Scheduling and Optimization and service appointment bundling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Lightning Experience and Salesforce Classic in these editions where Field Service is enabled: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95862e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95862e66 ">To configure the Field Service managed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95862e66 ">Customize Application </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95862e66 ">To assign a permission set license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95862e66 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95862e66 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95862e66 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The Field Service Integration permission set must have Read access to custom fields used in scheduling and optimization processes. For example, if a recordset filter criteria is defined for a Designated Shift, the Field Service Integration permission set requires Read access to fields that the recordset filter criteria uses. Or, if Dynamic Priority uses a formula field to calculate priority, the Field Service Integration permission set requires Read access to that custom formula field and any custom fields that the formula references.

1. From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab.
2. Click **Getting Started** and then **Permission Sets**.
3. On the Field Service Integration tile, click **Create Permissions** or **Update Permissions**.

When a permission set is current, the Create Permissions or Update Permissions link on the tile is replaced by a message indicating that it’s up to date.

The Field Service Integration permission set isn't tied to a license, and you can enable permissions to fit your organization’s needs without relying on one. This allows you to enable permissions for the Field Service Integration permission set on your own and give the Platform Integration User access to fields and objects when they need to be modified. The Field Service Integration is exclusive to the Platform Integration User.

#### See Also

- [Assign Field Service Permissions](https://help.salesforce.com/s/articleView?id=service.pfs_set_profiles_perms.htm&type=5&language=en_US)
- [Create Field Service Permission Sets](https://help.salesforce.com/s/articleView?id=service.pfs_get_started.htm&type=5&language=en_US)