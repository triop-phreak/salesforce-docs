---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad5718b51c15431fd21b81852399e9acf36ff86282ef09420532e566b44f433b
title: Permission Set Groups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/packaging-permission-set-groups.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-permission-set-groups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74b31dac596770bd7fb0fc9190cf74c62dd22df02eeeb6b46b16c07f6403eb69
products:
  - AppExchange
---

# Permission Set Groups

You can organize permission sets into groups and include them in first and second-generation managed packages. Permission set groups can be updated when you upgrade the package.

Keep these considerations in mind when you organize permission sets into groups to include in your managed packages:

**important:** You can't include object permissions for standard objects in managed packages. During package installation, all object permissions for standard objects are ignored, and aren't installed in the org.

Also:

- You can’t add permission sets constrained by a permission set license to managed or unmanaged packages.
- You can only package permissions for metadata that’s included in your package.
- You can add or remove permission sets in permission set groups as part of a package upgrade. Subscribers can also modify the permission set groups by muting permissions or adding or removing local permissions sets. Subscribers can't remove included permission sets from the permission set groups in the managed package.

**See Also**

- [_Salesforce Help_: Create a Permission Set Group](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create.htm&type=5)
- [_Salesforce Help_: Permission Set Groups Considerations](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_considerations.htm&type=5)
