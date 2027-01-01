---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9eeb226749264a835072ffeda754f3f3e5b6bdbf27ed99f64e0e672fd5aad649
title: "Optional: Add Sample Permission Set Group to a User Profile for CME Winter '23 and Later Releases"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_optional__add_sample_permission_set_group_to_a_user_profile_for_cme_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_optional__add_sample_permission_set_group_to_a_user_profile_for_cme_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92c3cf8596e5a2f4324592d0aa79bde6db648f826231bc7d7122f2a74d2a7b6e
description: In the previous step, you created the sample permission set groups and sample permission sets in your org. Now you can assign the CLM and DocGen sample permission sets groups or permission sets to your user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Optional: Add Sample Permission Set Group to a User Profile for CME Winter '23 and Later Releases

In the previous step, you created the sample permission set groups and sample permission sets in your org. Now you can assign the CLM and DocGen sample permission sets groups or permission sets to your user.

[CLM and DocGen Sample Permission Set Groups for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_set_groups_for_cme.htm&release=264.0.0&type=5 "A permission set group streamlines permissions assignment and management. Use a permission set group to bundle permission sets together based on user job functions. In CLM and DocGen, we recommend these sample permission sets and sample permission set groups for CME.")You can use a permission set group to bundle permission sets together based on user job functions. Users assigned the permission set group receive the combined permissions of all the permission sets in the group. You can include a permission set in more than one permission set group. Updates in a permission set propagate to all permission set groups that include the permission set. For more information on sample permission set groups, see .

Here's a list of permission set groups:

- CME CLM Administrator
- CME CLM User
- CME CLM Digital Experience Partner User
- CME DocGen Designer
- CME DocGen User
- CME DocGen Digital Experience User

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Click **Edit** next to the name of a user to whom you want to assign the Permission Set Group.
3. Make sure the User License is set to Salesforce.
4. Click the name of the user (not the Edit link).
5. In the Permission Set Group Assignments related list, click **Edit Assignments**.
6. In the **Available Permission Set Groups** list, select the Permission Set Group you created. Click **Add**, then **Save**.
7. Repeat steps 1 - 6 for all users.