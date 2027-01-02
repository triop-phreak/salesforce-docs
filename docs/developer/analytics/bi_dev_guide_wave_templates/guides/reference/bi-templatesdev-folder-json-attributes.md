---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b1b10ca6167030d202123f7a8c6618d2a82922bb517e7134457c37663165afd
title: folder.json Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/reference/bi-templatesdev-folder-json-attributes.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-folder-json-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21974bc0a92983da913d3205aa9cf10634d8f3d90f41c3eb93539a5195b32b7e
products:
  - CRM Analytics
---

# folder.json Attributes

The `folder.json` file attributes are:

| Attribute                                            | Required                                                                             | Description                                                                                                                                                                                                                                                               |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                                               | Yes for auto-installed templates, No for templates that use the configuration wizard | Folder developer name. For apps created from auto-installed templates, the folder developer name is required for the creation of app.                                                                                                                                     |
| `label`                                              | No                                                                                   | Folder label.                                                                                                                                                                                                                                                             |
| `description`                                        | No                                                                                   | Folder description.                                                                                                                                                                                                                                                       |
| `featuredAssets`                                     | Yes                                                                                  | Container for assets; this can be empty if no `featuredAssets` are present.                                                                                                                                                                                               |
| `featuredAssets` → `default`                         | No                                                                                   | Container for assets.                                                                                                                                                                                                                                                     |
| `featuredAssets` → `default`→ `assets`               | No                                                                                   | Container for array of assets.                                                                                                                                                                                                                                            |
| `featuredAssets` → `default`→ `assets`→ `id` element | No                                                                                   | Tokenized ID of dashboard asset.                                                                                                                                                                                                                                          |
| `featuredAssets` → `default`→ `assets`→ `name`       | No                                                                                   | Asset name.                                                                                                                                                                                                                                                               |
| `featuredAssets` → `default`→ `assets`→ `namespace`  | No                                                                                   | Asset namespace.                                                                                                                                                                                                                                                          |
| `featuredAssets` → `default`→ `assets`→ `type`       | No                                                                                   | Asset type, such as `dashboards`, `lenses`, or `eltDatflows`. Can be `null`.                                                                                                                                                                                              |
| `shares`                                             | No                                                                                   | Sharing rules for the folder.                                                                                                                                                                                                                                             |
| `shares` → `sharedWithID`                            | Yes, if `shares` is used.                                                            | User ID or Group ID to share this folder with.                                                                                                                                                                                                                            |
| `shares` → `accessType`                              | Yes, if `shares` is used.                                                            | Access type for the sharing rule. Valid values are `EDIT`, `MANAGE`, and `VIEW`.                                                                                                                                                                                          |
| `shares` → `shareType`                               | Yes, if `shares` is used.                                                            | The sharing type for the sharing rule. Valid values are `Group`, `Organization`, `Role`, `RoleAndSubordinates`, `RoleAndSubordinatesInternal`, `User`, `PortalRole`, `PortalRoleAndSubordinates`, `AllCspUsers`, `AllPrmUsers`, `PartnerUsers`, and `CustomerPortalUser`. |

**See Also**

- [Edit folder.json](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/concept/bi-templatesdev-edit-folder-json.md)
