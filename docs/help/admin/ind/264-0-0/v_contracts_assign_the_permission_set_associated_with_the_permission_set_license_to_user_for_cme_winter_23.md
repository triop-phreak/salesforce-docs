---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b63c21a5b7717857be7474ea867a9681ec4a651853fec7b16a1c14ebf074581
title: Assign the Permission Set Associated with the Permission Set License to User for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_assign_the_permission_set_associated_with_the_permission_set_license_to_user_for_cme_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_the_permission_set_associated_with_the_permission_set_license_to_user_for_cme_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 740eb968890c0259bfcaa6a8e774efc59860ee2adf2132b4d37c94d6c26fe3af
description: Once you have assigned a permission set license to a user, you have to assign the associated permission set to the user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Assign the Permission Set Associated with the Permission Set License to User for CME Winter '23 and Later Releases

Once you have assigned a permission set license to a user, you have to assign the associated permission set to the user.

Here's a list of permission sets:

- ContractMgmtInd CME Runtime User
- ContractMgmtInd CME Admin User
- ContractMgmtInd CME Digital Experience Partner User
- DocGenInd CME Runtime User
- DocGenInd CME Designer User
- DocGenInd CME Digital Experience User

For more information on permission set licenses and permission sets, see [CLM and DocGen Permission Set Licenses for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_licenses_for_cme.htm&release=264.0.0&type=5 "Permission set licenses incrementally provide user-level functionality for individual users. By assigning PSLs to users, administrators can extend a user’s entitlements. CLM and DocGen make a number of permission set licenses available for CME.")

To assign permission sets associated with the permission set license to your user, perform the following steps:

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Click the name of the user (not the Edit link).
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. In the **Available Permission Set** list, select the Permission Set you want to add.
5. Click **Add**, then **Save**.
6. Repeat steps 1 - 5 to assign permission sets to other users.