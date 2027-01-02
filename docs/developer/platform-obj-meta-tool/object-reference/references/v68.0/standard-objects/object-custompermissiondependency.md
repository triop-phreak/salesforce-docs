---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9aecb2817835f5de0d98678261dab5023fa0623bbaf919edbeb6e36bfc207454
title: CustomPermissionDependency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-custompermissiondependency.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custompermissiondependency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bb9b7707fef798ecba94e0f32e7f1ea1a420249d2686756683ae14631b34d2e
products:
  - Salesforce Platform
---
# CustomPermissionDependency

Represents the dependency between two custom permissions when one custom permission requires that you enable another custom permission.

## Version

Introduced in API version 32.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only users with View Setup and Configuration permission can access this object.

## Fields

### CustomPermissionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the custom permission that requires the permission that’s specified in `RequiredCustomPermissionId`.

This is a relationship field.
- **Relationship name:** CustomPermission
- **Relationship type:** relationship
- **Refers to:** [CustomPermission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custompermission.html)

### RequiredCustomPermissionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the custom permission that must be enabled when `CustomPermissionId` is enabled.

This is a relationship field.
- **Relationship name:** RequiredCustomPermission
- **Relationship type:** relationship
- **Refers to:** [CustomPermission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custompermission.html)

## Usage

The following Apex class contains a method that returns the IDs of all custom permissions that are required for the given custom permission ID. To use this class, save it in your organization.

```
public class CustomPermissionUtil {
   public String[] getAllRequiredCustomPermissions(String customPermId) {
      return getAllRequiredHelper(new String[]{customPermId});
   }

   private String[] getAllRequiredHelper(String[] customPermIds) {
      CustomPermissionDependency[] requiredPerms = [SELECT RequiredCustomPermissionId
                                                    FROM CustomPermissionDependency
                                                    WHERE CustomPermissionId
                                                    IN :customPermIds];
      String[] requiredPermIds = new String[]{};
      for (CustomPermissionDependency cpd : requiredPerms) {
         requiredPermIds.add(cpd.RequiredCustomPermissionId);
      }
      if (requiredPermIds.size() > 0) {
         customPermIds.addall(getAllRequiredHelper(requiredPermIds));
         return customPermIds;
      } else {
         return customPermIds;
      }
   }
}
```

For more information about using Apex classes, see the [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm).

