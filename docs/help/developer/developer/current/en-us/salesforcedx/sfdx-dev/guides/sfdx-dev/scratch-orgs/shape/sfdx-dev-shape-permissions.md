---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d853050917d0c6cca12365c2a84feb6fbf0fcff9b85838cdf5c3d44ca7df5f3
title: Org Shape Permissions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/shape/sfdx-dev-shape-permissions.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-shape-permissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2df9a4d77e2176a130a0a784152095ae58216a8a0943faf01c969ea5fab3945a
products:
  - Salesforce Platform
---

# Org Shape Permissions

A Salesforce admin for the Dev Hub org must assign permissions to users who plan to create org shapes, or create scratch orgs based on an org shape. If you already have a permission set for Salesforce DX users, you can update it to include access.

| Access                                   | Permissions                                                                        |
| ---------------------------------------- | ---------------------------------------------------------------------------------- |
| Create an org shape                      | Object Settings > Shape Representation > Create, Edit                              |
| Delete an org shape                      | Object Settings > Shape Representation > Delete                                    |
| Use an org shape to create a scratch org | No additional permissions are required besides the ones for creating scratch orgs. |

You don’t require the “Modify All Records” permission to delete shapes created by others because there can be only one active shape in the org at a time.

## Supported Licenses

In addition to providing users with appropriate permissions, be sure to assign the Salesforce license to Org Shape users. Other user licenses aren’t supported at this time.

**See Also**

- [Add Salesforce DX Users](https://developer.salesforce.com/docs/sfdx-setup/sfdx-setup-add-users.md)
- [_SOAP API Developer Guide_: ShapeRepresentation](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_shaperepresentation.htm)
