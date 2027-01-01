---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b41e0ac3f7d1f6e0b93a3331e91814d952b34539b87f46af7c5ae04f69d13263
title: Administrator Role in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_administrator_role.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70ac3b56a7b0cdb3e577d9664542e03c21a915fa0a54e89373b9df2e891af21b
description: The administrator role is the top-level role for an organization. This role is automatically created and can't be deleted directly or indirectly by import.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Administrator Role in B2C Commerce

The administrator role is the top-level role for an organization. This role is automatically created and can't be deleted directly or indirectly by import.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

The administrator role has these properties:

- Is always available in a new instance.
- Can't be deleted through B2C Commerce tools or by import.
- Has access to all known system modules in all known sites (per organization).
- Automatically gets access to all system modules of a newly created site.
- Automatically gets access to new modules when deploying new releases (for all organizations and sites).
- Can be extended with functional permissions.
- Can be extended with access permissions for custom modules.
- Can access permissions on all locales assigned to all roles. For locales created after Release 16.9, administrators explicitly grant locale-specific permissions to a relevant role.

These mechanisms ensure administrator access to all system modules:

- When a new site is created, the administrator role automatically receives the required access permissions for all site system modules. The administrator role maintains full access to all modules within all sites.
- When the server starts, B2C Commerce checks whether the organizational and site level administrator roles still have access to all known system modules in all sites. The administrator role automatically gets access to newly introduced system modules (for example, when deploying new releases).

## Retrieving Passwords

We recommend that all B2C Commerce customers and partners have one administrator who is responsible for the passwords of all their instances. This administrator is usually the default _admin_ user account included with every new instance. The admin user can create other named accounts that also have administrator permissions.

Developers use their own accounts to access instances and don't change or reset the global administrator password. After a dbinit is run on a sandbox, the administrator is responsible for changing the passwords for the sandbox back to the original passwords. See Using Dbinit.

Use security settings to configure Business Manager password behavior. An administrator can retrieve or reset a forgotten password by using the **Forgot your password?** feature.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Salesforce Support resets only the main administrator password for the admin account. Only a user logged in as the admin user can reset other accounts with administrative access.

## Import and Export

The B2C Commerce import logic rejects deletion attempts for the administrator role (for example, via DELETE mode import). The import logic also rejects any modification of system module access privileges (for example, via REPLACE mode import). The import log records both cases as warnings.

- **[Business Manager Module Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5)**  
    Module permissions grant access to specific B2C Commerce Business Manager modules. If a logged-in user has permission to access a Business Manager module, the module appears in the left pane.
- **[Business Manager Locale Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5)**  
    B2C Commerce Business Manager supports localization of business objects. Specify which users have access to a locale's data.
- **[Business Manager Functional Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5)**  
    Functional permissions aren't associated with a B2C Commerce tool module. They control access to specific functions in B2C Commerce.
- **[WebDAV Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5)**  
    To grant access to specific WebDAV folders, use WebDAV permissions. WebDAV permissions apply to your entire B2C Commerce organization.
- **[Assign a Price Adjustment Limit](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5)**  
    Assign limits per user for manual price adjustments in B2C Commerce Business Manager. Select a context of one, multiple, or all sites to which the limits apply.
- **[Find All Users with a Particular Permission](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5)**  
    Check which users have read or write access to a module in B2C Commerce Business Manager.

#### See Also

- [Create a Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_roles.htm&release=264.0.0&type=5 "A role is a named group of permissions. For example, group all the permissions related to catalog management into a role called Catalog Manager. Then assign this role to the user who manages the catalog.")
- [Manage Salesforce B2C Commerce Users](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_demandware_platform_users.htm&release=264.0.0&type=5 "When you add new B2C Commerce users (for example, Business Manager users), assign roles that restrict access to only the modules they need. Administrators who view the list of users can see when each user last logged in and the number of days since then. This information appears in the instance's time zone.")

## Business Manager Module Permissions

Module permissions grant access to specific B2C Commerce Business Manager modules. If a logged-in user has permission to access a Business Manager module, the module appears in the left pane.

Grant read-only permission to certain modules and preferences. Users with read-only permission can view preferences and modules but can't edit them. Read-only permission is available for most modules, including products, catalogs, price books, customers, orders, inventory, jobs, promotions, and site preferences. Write access includes read access.

You can also grant read-only permissions to Business Manager modules for all site-specific preferences. These preferences include locking, baskets, A/B tests, locales, currencies, source codes, gift certificates, guided search, sequence numbers, order, coupons, promotions, storefront toolkit, storefront URLs, system object definitions, and custom preferences.

If a Business Manager module provides site-specific functionality, permission is granted in context of that particular site or the entire organization. For example, orders are managed in the context of a site, so the permission on the Ordering module is granted in the context of the site.

## Business Manager Locale Permissions

B2C Commerce Business Manager supports localization of business objects. Specify which users have access to a locale's data.

To give users access to a locale, first create a role by using the **Locale Permissions** tab on the **Roles & Permissions** page. Assign the role to the user. Granting write access also grants read access. Because every role requires read permission for at least the default locale, Business Manager assigns read permission automatically.

For example, a user with write permission can edit products within a locale. The user can edit localizable fields, such as description and name, and non-localizable fields, such as the brand and the merchandiser.

A user with only read permission on the selected locale can't edit any fields, even non-localizable fields.

## Business Manager Functional Permissions

Functional permissions aren't associated with a B2C Commerce tool module. They control access to specific functions in B2C Commerce.

For example: to make Alice an agent who can log in on behalf of any customer of site ABC, Alice needs the functional permission `_Login_On_Behalf_` for site ABC.

To edit data, combine these permissions with Business Manager module permissions.

### Organization-Wide Functional Permissions

The following table lists the functional permissions that apply to your organization as a whole:

Catalogs and Libraries

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d171945e317">Permission</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d171945e320">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e317 ">Manage_All_Catalogs</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e320 ">
                  <p>Lets a user:</p>
                  <ul>
                    <li>view, create, edit, organization catalogs</li>

                    <li>assign catalogs to sites</li>

                    <li>view, create, and edit all assets in all catalogs in all languages and for all sites</li>

                  </ul>
                  <p style="margin-bottom:0;">Allows access to catalogs, categories, products, recommendations,
                    variation attributes, options, product category assignments, or catalog
                    images. Assign this permission to users who need access to Products,
                    Catalogs, Product Options, Product Sets, Recommendations, or Variation
                    Attributes modules.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e317 ">Delete_All_Catalogs</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e320 ">
                  <p>Lets a user:</p>
                  <ul>
                    <li>delete organization catalogs</li>

                    <li>delete all assets in all catalogs in all languages and for all
                      sites</li>

                  </ul>
                  <p style="margin-bottom:0;">Having the Manage_Site_Catalog functional permission along with the
                    Delete_All_Catalogs functional permission isn't enough to delete any
                    catalog. Only users with both Manage_All_Catalogs and Delete_All_Catalogs
                    can delete catalogs. As of Release 16.3, B2C Commerce automatically assigns the Delete_All_Catalogs permission to all users who previously had the Manage_All_Catalogs permission.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e317 ">Manage_All_Libraries</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e320 ">
                  <p style="margin-bottom:0;">Lets a user manage all libraries and their content assets for all
                    sites.</p>
                </td>

              </tr>
            </tbody>
          </table>

Pricing and Inventory

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d171945e398">Permission</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d171945e401">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e398 ">Manage_All_PriceBooks</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e401 ">
                  <p>Lets a user:</p><a name="b2c_bm_functional_permissions__ul_jvp_ypw_fwb"><!-- --></a>
                  <ul id="b2c_bm_functional_permissions__ul_jvp_ypw_fwb">
                    <li>view, create, edit, delete organization price books</li>

                    <li>assign price books to sites</li>

                    <li>view, create, edit, delete prices in all price books for any
                      product</li>

                    <li>view, create, edit, delete product options and shared option prices
                      (option prices aren't in price books)</li>

                  </ul>
                  <p style="margin-bottom:0;">Allows access to price books, product prices, and option prices. Assign
                    this permission to users who need access to Products, Product Options, or
                    Price Books.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e398 ">Manage_Inventory</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e401 ">
                  <p>Lets a user:</p><a name="b2c_bm_functional_permissions__ul_rw1_1qw_fwb"><!-- --></a>
                  <ul id="b2c_bm_functional_permissions__ul_rw1_1qw_fwb">
                    <li>view, create, edit, delete inventory lists</li>

                    <li>assign inventory lists to sites</li>

                    <li>view, create, edit, and delete inventory records in all inventory lists
                      for any product</li>

                  </ul>
                  <p style="margin-bottom:0;">Allows access to inventory lists and inventory records. Assign this
                    permission to users who need access to the Products and Inventory
                    modules.</p>
                </td>

              </tr>
            </tbody>
          </table>

Replication

 
| Permission | Description |
| --- | --- |
| Replication\_Run\_For\_Org | Lets a user manage and start data replication processes for global replication groups (that is, system object type definitions). |

Customers and Coupons

 
| Permission | Description |
| --- | --- |
| Merge\_Customers | Lets a user merge customers of one customer list into another customer list. |
| View\_Coupon\_Codes | Lets a user view full coupon codes in Business Manager, Open Commerce API (OCAPI), and through the export function. |

### Site-Wide Functional Permissions

The following table lists the available B2C Commerce functional permissions to restrict a role to a specific site or sites.

Catalogs and Libraries

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d171945e560">Permission</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d171945e563">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e560 ">Manage_Site_Catalog</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e563 ">
                  <p>For storefront catalog products, lets a user:</p>
                  <ul>
                    <li>view, create, edit, delete all non-localized attributes</li>

                    <li>view localized attributes for all locales</li>

                    <li>view, create, edit, delete localized attributes for allowed site
                      locales</li>

                  </ul>
                  <p>For products owned by another catalog, but assigned to the storefront
                    catalog, lets a user:</p>
                  <ul>
                    <li>view non-localized attributes</li>

                    <li>view localized attributes for all locales</li>

                    <li>browse all other catalogs and assign products from other catalogs to
                      the storefront catalog</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e560 ">Manage_Site_Library</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e563 ">Allows a user to edit an asset in a locale. The locale must be active for one of the sites that you have permissions for. If the locale isn't active, you can't edit the content.</td>

              </tr>
            </tbody>
          </table>

Pricing and Inventory

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d171945e632">Permission</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d171945e635">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e632 ">Manage_Site_PriceBooks</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e635 ">
                  <p>Lets a user:</p><a name="b2c_bm_functional_permissions__ul_iz3_bqw_fwb"><!-- --></a>
                  <ul id="b2c_bm_functional_permissions__ul_iz3_bqw_fwb">
                    <li>view site price books</li>

                    <li>view, create, edit, delete prices in site price books for site
                      products</li>

                  </ul>
                  <p>Users can't: </p>
                  <ul>
                    <li>edit any attributes of site price books</li>

                    <li>view non-site price books</li>

                  </ul>
                  <p>Site price books are assigned either directly to the site or through source codes. Users with this permission can't edit price
                    books not assigned to site or source code.</p>
                  <p style="margin-bottom:0;">Allows access to price
                    books, product prices, and option prices for the site. Assign this
                    permission to users who need access to Products, Product Options, or
                    Price Books.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e632 ">Manage_Site_Inventory</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171945e635 ">
                  <p> Lets a user:</p><a name="b2c_bm_functional_permissions__ul_hvc_cqw_fwb"><!-- --></a>
                  <ul id="b2c_bm_functional_permissions__ul_hvc_cqw_fwb">
                    <li>view site inventory list</li>

                    <li>view, create, edit, delete inventory records in site inventory list
                      for site products</li>

                  </ul>
                  <p>Users can't:</p>
                  <ul>
                    <li>edit any attributes of site inventory list</li>

                    <li>view non-site inventory lists</li>

                  </ul>
                  <p style="margin-bottom:0;">Allows access to inventory lists and inventory records. Assign this
                    permission to users who need access to the Products and Inventory
                    modules.</p>
                </td>

              </tr>
            </tbody>
          </table>

Replication

 
| Permission | Description |
| --- | --- |
| Replication\_Run\_For\_Site | Lets a user manage and start data replication processes for site-specific replication tasks (that is, search indexes). |

Customers and Orders

 
| Permission | Description |
| --- | --- |
| Adjust\_Item\_Price | Allows a user to add or delete a price adjustment at the item level. |
| Adjust\_Shipping\_Price | Allows a user to add or delete a price adjustment at the shipping level. |
| Adjust\_Order\_Price | Allows a user to add or delete a price adjustment at the order level. |
| Delete\_Order\_Note | Allows a user to delete a note at the order or basket level. |
| Delete\_Order | Allows a user to delete all order information (including personal data in the order). |
| Create\_Order\_On\_Behalf\_Of | Allows administrators to log in to the storefront on behalf of a customer, and allows a rep to create orders via the Shop API. |
| Search\_Orders | Allows a user to search for orders as an agent via the Shop API. |
| Handle\_External\_Orders | Allows a user to handle external orders as an agent via the Shop API. |

Login and Agent

 
| Permission | Description |
| --- | --- |
| Login\_On\_Behalf | Allows administrators to log in to the storefront on behalf of a customer, provided they also have the Create\_Order\_On\_Behalf\_Of functional permission. For example, a call center application can access storefront data, but is restricted to the storefront. |
| Login\_Agent | Lets an application log in as a customer in the storefront. Restricts the access to only those Business Manager users who have the permission `Login_Agent`. This permission lets an application, such as a call center application, access storefront data, but limits it to specific sites. |
| Access\_Protected\_Storefront | Allows a user to access a password-protected storefront. |

Import and Export

 
| Permission | Description |
| --- | --- |
| Access\_Customer\_and\_CustomerList\_Impex | Controls access to the Customers and Customer List in the Business Manager Import and Export module. Users can use the import and export buttons to import and export data. Limiting authorization provides better control over data import and export operations. It helps organizations maintain data integrity and follow security policies. Users can view relevant files and status overview on the Import and Export page. |

## WebDAV Permissions

To grant access to specific WebDAV folders, use WebDAV permissions. WebDAV permissions apply to your entire B2C Commerce organization.

 
| Permission | Description |
| --- | --- |
| `/cartridges` | Write access to the files in the `/cartridges` folder and its subfolders. |
| `/catalogs/*` | Read or write access to your organization's catalogs. Grant access to all catalogs or selected catalogs. |
| `/dynamic/*` | Read or write access to your organization's dynamic folders. Grant access to all dynamic folders or selected dynamic folders. |
| `/libraries/*` | Read or write access to your organization's libraries. Grant access to all libraries or selected libraries. |
| `/realmdata` | Write access to the files in the `/realmdata` folder and its subfolders. |
| `/securitylogs` | Read access to the files in the `/securitylogs` folder and its subfolders. |
| (all other folders) | Read or write access to other top-level folders. |

### Permissions for Impex Folders

If you grant permission to a root folder with an asterisk, B2C Commerce grants full permission to all its subfolders, even if you haven't granted permission to a specific subfolder. For a subfolder with an asterisk, B2C Commerce also grants read and write permissions to all its subfolders unless you set permission for a subfolder to read only.

For example, the root folder `/impex/*` has an asterisk. You can access `/impex/subfolder`, even if permission isn't granted.

For the subfolder `/impex/test/*`, select the read option to limit access to `/impex/test/subfolder` as read only.

To grant access to custom subfolders of `/impex`, click **Manage custom folders**.

## Assign a Price Adjustment Limit

Assign limits per user for manual price adjustments in B2C Commerce Business Manager. Select a context of one, multiple, or all sites to which the limits apply.

Access limits programmatically via the Script API, `dw.order.LineItemCtnr.verifyPriceAdjustmentLimits()`.

Open Commerce API (OCAPI) checks for price adjustment limit violations when someone creates a manual price adjustment through this endpoint:

```
POST /baskets/\{basket_id\}/price_adjustments
```

Price adjustment limits are imported and exported through the site import/export.

1. Open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Organization** | **Roles & Permissions**, and then select **Administrator**.
2. On the **Price Adjustment Limits** tab, select the context in which you want to assign permissions.
3. Click **Apply**.
4. To add a limit, click **Add...**.
5. On the Add Price Adjustment Limit window, select a type (Item, Shipping, or Order), a unit (a currency or percent), and an amount, and then click **Save**.
    
    Price adjustment limits validation considers only the access roles with price adjustment [permissions](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-setting-permissions-for-csc.html) configured. Validation considers only price adjustment limits that are assigned to an access role with a specific type of price adjustment permission. The type of price adjustment permission, item, order, or shipping, depends on the type of the manual price adjustment. To prevent all users with access to a role from creating unlimited manual item price adjustments, define price adjustment limits to access roles with an item, order, or shipping price adjustment permission.
6. To change the context, click **Select Context**.
    
    When you change context from one to multiple sites, for example, you can see unassigned limits.
7. To assign a limit, select the checkbox next to the limit and click **Update**.
8. To unassign a limit, deselect the checkbox next to the limit and click **Update**.
9. To revert changes, click **Reset** before you click **Update**.
    
    When you click **Update**, your changes can't be reverted.

## Find All Users with a Particular Permission

Check which users have read or write access to a module in B2C Commerce Business Manager.

1. Open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Organization** | **Permission Audit**.
2. Select a permission and, optionally, select an access level or site.
3. Click **Find**.
4. To sort or filter the user list, click **Export to CSV**.
    
    You can sort and filter the data in the CSV file.