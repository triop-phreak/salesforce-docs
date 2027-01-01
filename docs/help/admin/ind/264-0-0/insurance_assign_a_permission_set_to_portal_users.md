---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 742a727c2cd494fc4d9bfe619da8b86df48095eaabdc429abc116d2730b0666f
title: Assign a Permission Set to Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_assign_a_permission_set_to_portal_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_assign_a_permission_set_to_portal_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 404fce010deb508057dfa849ba29f82a149096f9bfe7cb31cea93add1279fa04
description: Create and assign a permission set for portal users to grant the license and permissions they need to access the Insurance Policyholder Portal.
products:
  - Insurance
release: "264"
---
# Assign a Permission Set to Portal Users

Create and assign a permission set for portal users to grant the license and permissions they need to access the Insurance Policyholder Portal.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong>USER PERMISSIONS NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **New**.
3. Provide a name for the permission set, for example, FSC Insurance.
4. For License, select **FSC Insurance**, and then save your changes.
5. From Setup, in the Quick Find box, enter Users, and then select **Users**.
6. Click a user who’s assigned one of the customer community profiles.
7. In Permission Set Assignments, click **Edit Assignments**.
8. From Available Permission Sets, select the permission set that you created and an appropriate user profile permission set. For example, if the customer user profile is Customer Community Plus Login User, select FSC Insurance as the user profile permission set.
9. Click **Add**.
10. Save your changes.
11. Create an OmniStudio permission set for your portal users. See [Create an OmniStudio Permission Set for Standard Experience Users](https://help.salesforce.com/s/articleview?id=xcloud.os_create_an_omnistudio_permission_set_for_standard_experience_users_7203.htm&type=5).
12. Assign the OmniStudio permissions set to your portal users. See [Assign the OmniStudio Permission Set or Group to Standard Experience Site Users](https://help.salesforce.com/s/articleview?id=xcloud.os_assign_the_omnistudio_permission_set_or_group_to_standardexperience_users_7452.htm&type=5).