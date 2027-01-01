---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c32e24a03918345d521670326be4d927830c0584d3144cf3e1a3eab64fc1890
title: Roles and Permissions in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_roles_and_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_roles_and_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc0615efa879ca09a759e9ef840f18d6c5210089f5384181bd811eca143ab32b
description: We recommend limiting access to modules to only users who use the module. To restrict and grant access to modules, use roles and permissions. When you configure roles and permissions properly, a user who logs in to B2C Commerce sees only the modules that their job requires. This approach eliminates confusion and increases security.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Roles and Permissions in B2C Commerce

We recommend limiting access to modules to only users who use the module. To restrict and grant access to modules, use roles and permissions. When you configure roles and permissions properly, a user who logs in to B2C Commerce sees only the modules that their job requires. This approach eliminates confusion and increases security.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Roles and permissions described here are for Business Manager users only and not for storefront customers.

## Roles

Roles represent groupings of permissions. They're defined in the context of an organization. Assign multiple roles to a user and associate these roles with permissions. A user owns the permissions assigned to each of their roles. The administrator role has permissions on all Business Manager modules on the Administration menu. For more information, see [Administrator Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5 "The administrator role is the top-level role for an organization. This role is automatically created and can't be deleted directly or indirectly by import."). Create your own roles depending on your specific needs for the site's organization. To create a role, see [Create a Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_roles.htm&release=264.0.0&type=5 "A role is a named group of permissions. For example, group all the permissions related to catalog management into a role called Catalog Manager. Then assign this role to the user who manages the catalog."). Check your assigned roles, including instance filters, on the Account Information page in Account Manager.

## Permissions

Configure Business Manager [module permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5 "Module permissions grant access to specific B2C Commerce Business Manager modules. If a logged-in user has permission to access a Business Manager module, the module appears in the left pane.") and [functional permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5 "Functional permissions aren't associated with a B2C Commerce tool module. They control access to specific functions in B2C Commerce."). Module permissions include the ability to replicate and edit B2C Commerce data. Functional permissions cover logging in on behalf of a shopper or as a shopper, which is useful for support, and transferring files via WebDAV. To edit data, combine functional permissions with module permissions. Specify read or write access for most data, for one or more sites or across all sites in an organization.

You can also grant WebDAV permissions. To control which API clients can access WebDAV directories, see [Configure WebDAV Client Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_web_dav_client_permissions.htm&release=264.0.0&type=5 "Edit the JSON configuration document in Business Manager to set which API clients can access which WebDAV directories.").

To view a list of all users assigned to a specific permission, [audit a permission](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5 "Check which users have read or write access to a module in B2C Commerce Business Manager.").

## Business Manager Example

This example assumes that you have multiple B2C Commerce sites and assign different levels of permissions to different users.

  
| User Name | Title | Access Needs |
| --- | --- | --- |
| Marie | VP of Marketing | Views pricing and inventory for all sites. Views content assets for all sites. |
| Traude | Site Merchandiser | View and edit storefront catalog, pricing, and inventory. A site merchandiser is important if multiple businesses that don't want to share data run on the same realm. The site merchandiser can see data only for their site. |
| Lucas | Site Administrator | Can't view catalog, pricing, or inventory data. Can transfer data via WebDAV. Can replicate data. Can import or export data. Can run jobs. |
| Henry | eCommerce Developer | Needs full access to catalog, pricing, and inventory data across all sites. Permission to transfer data via WebDAV or replicate data. These permissions function only for the sandbox. |

As a first step, create roles.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206105e190">Role</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206105e193">Business Manager Permissions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206105e196">Functional Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e190 ">corporate</td>

            <td data-label="Business Manager Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e193 ">
              <p>For each site, add these site permissions:</p>
              <ul>
                <li>Products and Catalogs</li>

                <li>Content</li>

              </ul>
            </td>

            <td data-label="Functional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e196 ">No permissions assigned.</td>

          </tr>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e190 ">merchandiser</td>

            <td data-label="Business Manager Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e193 ">
              <p>For a specific site, add these site permissions:</p>
              <ul>
                <li>Products and Catalogs</li>

                <li>Content</li>

                <li>Search</li>

                <li>Online Marketing</li>

                <li>Ordering</li>

                <li>Analytics</li>

              </ul>
            </td>

            <td data-label="Functional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e196 ">
              <p>Assign these:</p>
              <ul>
                <li>Manage_Site_Catalog</li>

                <li>Manage_Site_PriceBooks</li>

                <li>Manage_Site_Inventory</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e190 ">site_admin</td>

            <td data-label="Business Manager Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e193 ">
              <p>Add the following organization permissions:</p>
              <ul>
                <li>Replication</li>

                <li>Site Development module, Import &amp; Export Site Development and Site Import &amp;
                  Export</li>

                <li>Operations</li>

              </ul>
              <p>For a specific site, add these site permissions:</p>
              <ul>
                <li>All Batch Processes</li>

                <li>All Import &amp; Export modules</li>

              </ul>
            </td>

            <td data-label="Functional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e196 ">
              <p>Assign these:</p>
              <ul>
                <li>Replication_Run_For_Org</li>

                <li>WebDAV_Realm_Access</li>

                <li>WebDAV_Manage_Customization</li>

                <li>WebDAV_Transfer_Files</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e190 ">developer</td>

            <td data-label="Business Manager Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e193 ">
              <ul>
                <li>All Site Development modules</li>

                <li>Operations - Custom Log Settings, Pipeline Profiler</li>

              </ul>
            </td>

            <td data-label="Functional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e196 ">No permissions assigned.</td>

          </tr>
        </tbody>
      </table>

After you create the roles, assign users to them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206105e374">User</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206105e377">Role</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e374 ">Marie</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e377 ">
              <p style="margin-bottom:0;">corporate</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e374 ">Traude</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e377 ">
              <p>merchandiser </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> To give Traude view access to prices and inventory for all sites and edit access only for Traude's site, also add Traude to the corporate role.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e374 ">Lucas</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e377 ">
              <p style="margin-bottom:0;">site_admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e374 ">Henry</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d206105e377 ">developer</td>

          </tr>
        </tbody>
      </table>

- **[Administrator Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5)**  
    The administrator role is the top-level role for an organization. This role is automatically created and can't be deleted directly or indirectly by import.
- **[Configure WebDAV Client Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_web_dav_client_permissions.htm&release=264.0.0&type=5)**  
    Edit the JSON configuration document in Business Manager to set which API clients can access which WebDAV directories.
- **[WebDAV Client Permissions JSON Format](https://help.salesforce.com/s/articleView?id=cc.b2c_webdav_client_permissions_json_format.htm&release=264.0.0&type=5)**  
    The JSON configuration document for WebDAV client permissions lists each API client and the directories and operations it can access.