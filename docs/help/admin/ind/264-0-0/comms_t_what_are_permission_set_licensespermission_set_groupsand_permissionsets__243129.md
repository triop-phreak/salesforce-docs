---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b07e6548d40e86aac3e77b454c5c4d5c7187146055d9b798b2462008a7b83ac8
title: What are Permission Set Licenses, Permission Set Groups, and Permission Sets?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_what_are_permission_set_licensespermission_set_groupsand_permissionsets__243129.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_what_are_permission_set_licensespermission_set_groupsand_permissionsets__243129.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50e93476363b1563cf6f3bf4c70e4c638d90b1be5cf87e142bc72bebd96ed483
description: You can control users' access to CME features and functionality with permission set licenses, permission set groups, and permission sets.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# What are Permission Set Licenses, Permission Set Groups, and Permission Sets?

You can control users' access to CME features and functionality with permission set licenses, permission set groups, and permission sets.

## Permission Set Licenses

Permission set licenses incrementally provide user-level functionality for individual users. By assigning PSLs to users, administrators can extend a user’s entitlements. Administrators in subscriber orgs can view their permission set license entitlements in their orgs’ Company Information page in Setup once their org is provisioned. Then, they can assign permission set licenses, along with their related standard permission sets, to end-users who require the permissions in the license.

## Permission Sets

Permission sets are a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles. Assign permission sets available in the managed package along with permission set licenses to extend access to users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

You can only assign permission sets if your org uses Communication, Media and Energy Cloud Permission Set Licenses. If your org uses Managed Package Licenses, you can't assign permission sets.

## Permission Set Groups

Permission Set Groups streamline permissions assignment and management. Use a permission set group to bundle permission sets together based on user job functions. Users assigned the permission set group receive the combined permissions of all the permission sets in the group. You can include a permission set in more than one permission set group. Updates in a permission set propagate to all permission set groups that include the permission set.

## Sample Permission Sets and Permission Set Groups

With the Spring '22 release, you can also optionally deploy and install sample permission sets and permission set groups. The sample permission sets provide object, class, and page access. The sample permission set groups are customized to provide access rights for specific personas. You can use these samples with either Managed Package Licenses or permission set licenses. You can download the sample permission sets.

See Also: [Deploy Sample Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_deploy_sample_permission_sets_and_permission_set_groups_243148.htm&release=264.0.0&type=5 "You can optionally deploy and install sample permission sets and permission set groups. The sample permission sets provide object, class, and page access for your cloud. You can use permission set groups with both types of CME licenses - managed package licenses and permission set licenses.")