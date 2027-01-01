---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78264edfa17ade13f9179714a8483dd808902d0759fc78b23893a5285477d087
title: Permission Sets for Education Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_permission_sets_for_organizing_portal_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_permission_sets_for_organizing_portal_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31ffebb1b449dd6eeee1a40b6f8af04d29f3ec641af5abcd7c2f3e6dbff9d310
description: Create permission sets to assign object and field permissions so that constituents can use the components in the Education Portal template for Experience Cloud.
products:
  - Education
release: "264"
---
# Permission Sets for Education Portal Users

Create permission sets to assign object and field permissions so that constituents can use the components in the Education Portal template for Experience Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

A permission set is a way to assign object and field permissions so that constituents can use the components in a portal. Permission sets can also grant access to your portal.

All Education Portal users need the Education Cloud for Experience Cloud User permission set license. This permission set gives users a combination of Read and Edit access to fields in the portal, depending on the use case. Additionally, system permissions, paired with audiences, help tailor constituents' experiences based on their roles.

To use the Experience Cloud functionality in Education Cloud, users need the Customer Community Plus license. This license allows for the additional record sharing that’s needed for many of Education Cloud’s portal experiences. See [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&language=en_US).

Control access to the content and features of education portal by creating permission sets and managing permission set assignments. For example, create one permission set for applicants, one for students, and one for alumni. See [Create Permission Sets](https://help.salesforce.com/s/articleview?id=platform.perm_sets_create.htm&type=5) and [Manage Permission Set Assignments](https://help.salesforce.com/s/articleview?id=platform.perm_sets_manage_assignments.htm&type=5).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important The standard system permission sets in Education Cloud provide users the access to the relevant portal elements. To add or remove access to objects and fields, see [Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleview?id=platform.perm_sets_object_perms_edit.htm&type=5) and [Set Field Permissions in Permission Sets and Profiles](https://help.salesforce.com/s/articleview?id=platform.users_profiles_fls.htm&type=5).

After you assign portal users a permission set, use the permission set to grant portal access. See [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleview?id=platform.networks_customize_members.htm&type=5).