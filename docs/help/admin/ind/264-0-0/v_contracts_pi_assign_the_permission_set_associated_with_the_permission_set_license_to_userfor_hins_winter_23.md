---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc7f7f6027822c75781b83449bad3865b9750b8cf453990e2dcc513a24b512f4
title: Assign the Permission Set Associated with the Permission Set License to User for HINS Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pi_assign_the_permission_set_associated_with_the_permission_set_license_to_userfor_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_assign_the_permission_set_associated_with_the_permission_set_license_to_userfor_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a58cf64ba33358d0c336a03d960d111048e88e60e35532bf3d325b23fe34973
description: Once you have assigned a permission set license to a user, you have to assign the associated permission set to the user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Assign the Permission Set Associated with the Permission Set License to User for HINS Winter '23 and Later Releases

Once you have assigned a permission set license to a user, you have to assign the associated permission set to the user.

For more information on permission set licenses and permission sets, see [CLM and DocGen Permission Set Licenses and for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_licenses_and_for_hins_365039.htm&release=264.0.0&type=5 "Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. CLM and DocGen make a number of permission set licenses available for HINS.") .

Here's a list of permission sets:

- ContractMgmtInd HINS Runtime User
- ContractMgmtInd HINS Admin User
- ContractMgmtInd HINS Digital Experience Partner User
- DocGenInd HINS Runtime User
- DocGenInd HINS Designer User
- DocGenInd HINS Digital Experience User

To assign permission sets associated with the permission set license to your user, perform the following steps:

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Click the name of the user (not the Edit link).
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. In the **Available Permission Set** list, select the Permission Set you want to add.
5. Click **Add**, then **Save**.
6. Repeat steps 1 - 5 to assign permission sets to other users.