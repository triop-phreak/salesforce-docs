---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eff61c847f9176707a67ca8505ff8d1fec6b907a4365fde9d150ceaa71c8befa
title: Import and Export Roles and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_importing_and_exporting_roles_and_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_importing_and_exporting_roles_and_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21a8d611db192189b880e9df8687cc4eebf1dbe5f79be915e682e05717bef570
description: Import and export access roles and users through the Site Import & Export module in B2C Commerce Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import and Export Roles and Permissions

Import and export access roles and users through the Site Import & Export module in B2C Commerce Business Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

To import and export access roles and users through the **Site Import & Export** module, you need several permissions. To import or export users, you need permissions to the Users module. To import or export access roles, you need permissions to the Roles & Permissions module. To import or export user-role assignments, you need permissions to both the Users module and the Roles & Permissions module.

## Role Locale Permissions Import/Export

B2C Commerce grants a role in an import file without a locale permission read permission only on the default locale and logs a warning. This behavior occurs because, starting with Release 16.9, a role export file always includes locale-level permissions. A file without locales was created with a previous release, when all roles had access to all locales. For backward compatibility, B2C Commerce grants roles without locale permissions read access to the default locale when you import an older file.

## Resource Path Concept

A resource path is a semantic, human-readable ID that denotes a specific entity in B2C Commerce. B2C Commerce recognizes several resource path classes: Business Manager module (BUSINESSMGR/), functional permission (OBJECT/), WebDAV (WEBDAV/), locale (LOCALES/), object path (OBJ/), and SCAPI. Organization and site are the two scopes within OBJECT/ paths. The advantage of a semantic ID is that it remains constant over different instances (that is, development, production, staging, and sandbox).

## Resource Path for Module Permissions

The syntax of the resource path is:

```
BUSINESSMGR/SystemMenu|CustomMenu/<ID of the organization>/-|<ID of the site>/<ID of the Business Manager module>
```

- SystemMenu | CustomMenu: SystemMenu denotes a Business Manager module provided by B2C Commerce. CustomMenu denotes a Business Manager module provided by merchants' custom cartridge.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note The resource path is valid as a whole only if the resource type and the type of the Business Manager module, as denoted by the subpath, match. If the resource type is "SystemMenu", but the subpath denotes a custom Business Manager module, the path can't be valid as a whole. If the resource type is "CustomMenu", the Business Manager module must be provided by a custom cartridge. Only the Business Manager menu actions provided by merchant customization can be "CustomMenu".
- <ID of the organization> is the ID of the merchant's organization: "Sites".
- \-|<ID of the site>: Use a dash (-) to denote that the module is one of the Administration modules (and is organization-wide). If the module is site-specific, name the site for which to enable the module. The syntax is invalid if the module isn't site-specific and the name of a site is provided.
- <ID of the Business Manager module>: supply the name of the Business Manager module to grant access to, as defined in the Business Manager extension file. The path is valid if the Business Manager module named is available in the passed organization.

## Resource Path for Functional Permissions

Functional permissions support only two types of resource paths:

- Resource path to an organization: OBJECT/Organization/Sites
- Resource path to a site: OBJECT/Site/Sites/SiteGenesis

The syntax of the resource path is:

```
OBJECT/Organization|Site/<ID of the organization>/<ID of the site>
```

Depending on the type of functional permission, either a resource path to an organization or to a site can be used. Examples of valid resource paths for functional permissions are:

```
OBJECT/Organization/Sites
OBJECT/Site/Sites/SiteGenesis
OBJECT/Site/Sites/Storefront
```

Examples of invalid resource paths for functional permissions:

```
OBJECT/Site/Sites
OBJECT/Organization/Sites/Storefront
```

B2C Commerce provides these functional permissions:

   
| Permission | Scope | Description | Valid Resource Path |
| --- | --- | --- | --- |
| Login\_On\_Behalf | Site | Lets administrators log in to the storefront on behalf of a customer. | OBJECT/Site/Sites/YourShopHere |
| WebDAV\_Transfer\_Files | Organization | Allows access to log files or impex directories on the server via WebDAV | OBJECT/Organization/Sites |
| WebDAV\_Manage\_Customization | Organization | Allows access to directories of all custom cartridges via WebDAV | OBJECT/Organization/Sites |

## User Import

The B2C Commerce user import includes:

- User credentials
- User profile data, except address data
- User role assignments

During import:

- Behavior depends on import mode: MERGE and UPDATE update an existing user with the same login; REPLACE deletes and recreates the user; DELETE removes the user. Existing users aren't skipped (except hidden/internal users).
- The import skips the role-user assignment if the access role doesn't exist.
- The import is always executed in the organization domain.
- Users and role-user assignments are always imported into the organization domain.

#### See Also

- [Create a Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_roles.htm&release=264.0.0&type=5 "A role is a named group of permissions. For example, group all the permissions related to catalog management into a role called Catalog Manager. Then assign this role to the user who manages the catalog.")
- [Site Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_site_import_export.htm&release=264.0.0&type=5 "The site.xsd schema file describes the structure of data that is exported from an instance to a zip file, or imported from a .zip file. The site.xsd file describes all site-related data and global, non-site-related data (that is, organization-level data, such as shipping methods).")