---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93bae536d10f445fa84c1b942ea4bd42d8c694f61d49f953b3875744e52cd34a
title: Create a Role in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e124fdac90be449403dac7fea2a5058b05a6c561f0f6defe38ac2c4471f4480
description: A role is a named group of permissions. For example, group all the permissions related to catalog management into a role called Catalog Manager. Then assign this role to the user who manages the catalog.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Role in B2C Commerce

A role is a named group of permissions. For example, group all the permissions related to catalog management into a role called Catalog Manager. Then assign this role to the user who manages the catalog.

Watch this video to see how to create a role in B2C Commerce.

If you can’t watch the video in full screen, open this link in a new tab: [Create a Role in B2C Commerce](https://salesforce.vidyard.com/watch/ZUSt3ukp6bPUdbaN7JuEoM).

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

The SiteGenesis application contains several roles predefined for your convenience, such as the Administrator role. You can import and export these roles. Use the roles without modification or configure them to meet your needs. If necessary, remove the roles and create your own set of roles. Make sure that you grant at least one user access to the Roles & Permissions module.

To manage roles and permissions, you need permissions to the Roles & Permissions module. To add a user and manage user login and credential information, you need permissions to the Users module. To assign or unassign roles, you need permissions to both the Users module and the Roles & Permissions module.

If no user has access to the Roles & Permissions module, contact B2C Commerce Support to restore access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note A list of assigned roles also appears on the Roles page of a user definition.

1. Open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Organization** | **Roles & Permissions**.
    
    Roles marked with a yellow triangle are security-sensitive. They have permission to manage users or access roles or both. Use care when changing these roles so you don't give access privileges to the wrong users.
2. Click **New**.
3. On the General tab, define or edit general information and click **Apply**.
    
    A role's ID is limited to:
    
    - letters (including non-Latin)
    - numbers
    - white space
    - special characters: `_ ! " & \ ' ( ) + - . , / : < > ? @ [ ]`
    
    B2C Commerce rejects IDs that contain unsupported characters, so you can't create or import the role.
4. On the Users tab, select users and click **Assign**.
    
    To assign users to a role on the Users tab, you also need permissions to the Users module.

#### See Also

- [Create a Role in Business Manager (Video)](https://salesforce.vidyard.com/watch/ZUSt3ukp6bPUdbaN7JuEoM)
- [Administrator Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5 "The administrator role is the top-level role for an organization. This role is automatically created and can't be deleted directly or indirectly by import.")
- [Import and Export Roles and Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_importing_and_exporting_roles_and_permissions.htm&release=264.0.0&type=5 "Import and export access roles and users through the Site Import & Export module in B2C Commerce Business Manager.")

## Assign Business Manager Module Permissions

Assign each role access to B2C Commerce Business Manager modules.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Organization** | **Roles & Permissions**.
2. Select a role.
3. On the **Business Manager Modules** tab, select the context in which you want to assign permissions.
    
    To change a context that you already specified, click **Select Context**. To revert from individual sites to `Organization`, uncheck **Sites** before checking **Organization**.
4. Click **Apply**.
5. For each module, select **Read** or **Write** to turn permissions on or off.
    
    If a user has read-only permission, they can see the respective module, but can't create, edit, or configure settings in that module. This also applies to access through the B2C Commerce API.
6. Click **Update**.

## Assign Functional Permissions

Functional permissions let a role perform an action in B2C Commerce.

1. Open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Organization** | **Roles & Permissions**.
2. Select a role.
3. On the **Functional Permissions** tab, select the context where you want to assign permissions.
    
    To change the context you specified, click **Select Context**. To revert from individual sites to Organization, uncheck **Sites**. Then check **Organization**.
4. Assign functional permissions to your role.
    
    The site selector lists only the sites where you have access to at least one site-specific module. The Select Context dialog lists all sites.
5. Click **Update**.
    
    All permissions are cumulative.

## Assign WebDAV Permissions

Selecting a WebDAV permission that ends with an asterisk ('/catalogs/\*', '/libraries/\*', or '/dynamic/\*') or '(all other folders)' grants the permission for all future subfolders automatically. To prevent this behavior, check the sub-permissions manually in B2C Commerce Business Manager.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Organization** | **Roles & Permissions**.
2. Select a role.
3. On the WebDAV Permissions tab, grant read or write access to specific folders.
    
    See [WebDAV Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_administrator_role.htm&release=264.0.0&type=5 "To grant access to specific WebDAV folders, use WebDAV permissions. WebDAV permissions apply to your entire B2C Commerce organization.").
4. **Optional:** To grant access to a custom subfolder of /impex, click **Manage custom folders** in the Impex row, enter the folder paths separated by semicolons, and click **Apply**.
5. Click **Update**.

## Assign Locale Permissions

Assign permissions on individual locales to a role in B2C Commerce Business Manager. A user with no permission on a locale can't view or edit localized attributes in that locale.

1. Open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Organization** | **Roles & Permissions**.
2. Select a role.
3. On the Locale Permissions page, click a locale, for example, **de**.
4. To grant read or write access to specific locales, select the checkboxes, and then click **Update**.
    
    To configure a locale's fallback and regional settings, see [Configure Organization Locales for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_organization_locales.htm&release=264.0.0&type=5 "Set locale settings for both your overall organization and the org’s storefronts.").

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