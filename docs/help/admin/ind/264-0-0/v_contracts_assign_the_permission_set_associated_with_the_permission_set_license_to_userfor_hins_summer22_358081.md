---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab9097b3d8de8e8403be967097da74f4d2ac4322030aab1e0ea4d1f4676229cb
title: Assign the Permission Set Associated with the Permission Set License to User for HINS Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_assign_the_permission_set_associated_with_the_permission_set_license_to_userfor_hins_summer22_358081.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_the_permission_set_associated_with_the_permission_set_license_to_userfor_hins_summer22_358081.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e8708efd9a6cc331d7aaab60aad48881de882b3b42ba17bc121a6890706f24b
description: Once you have assigned a permission set license to a user, you have to assign the associated permission set to the user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Assign the Permission Set Associated with the Permission Set License to User for HINS Summer '22

Once you have assigned a permission set license to a user, you have to assign the associated permission set to the user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

New and existing customers upgrading to Spring '22 continue to use Managed Package Licenses. Starting Spring '22, the Salesforce Vlocity Health and Vlocity Insurance packages support permission set licenses to incrementally extend the functionality of user licenses. However, permission set licenses will be available to customers at a future date.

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

**See Also**

[CLM and DocGen Permission Set Licenses and for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_licenses_and_for_hins_365039.htm&release=264.0.0&type=5 "Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. CLM and DocGen make a number of permission set licenses available for HINS.")