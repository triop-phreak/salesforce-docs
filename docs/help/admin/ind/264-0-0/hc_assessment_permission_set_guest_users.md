---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2b94e83b3e8dd0c59310e66f199c264ce8d16bdf87a73e87d03eeb9db81df27
title: Create an Omnistudio Permission Set and Assign it to Assessment Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_assessment_permission_set_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_assessment_permission_set_guest_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caa885e19a143ca728becc9250fa6450ceed76926cd98e8a0260318d5e7a00c5
description: Guest users on an Experience Cloud site require access to Omnistudio to complete assigned assessments on the site. Create an Omnistudio custom permission set and assign it to the Experience Cloud guest user.
products:
  - Health
release: "264"
---
# Create an Omnistudio Permission Set and Assign it to Assessment Guest Users

Guest users on an Experience Cloud site require access to Omnistudio to complete assigned assessments on the site. Create an Omnistudio custom permission set and assign it to the Experience Cloud guest user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Health Cloud Customer Community or Health Cloud Customer Community Plus license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d140135e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140135e60 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140135e60 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. To create a permission set, click **New**.
3. Enter a label. We suggest OmniStudio Guest User.
4. Keep the default API Name.
5. In the **License** dropdown, select **Omnistudio**.
6. On the Permission Set Overview page, click **System Permissions**.
7. Click **Edit**.
8. Select **Enables admin/developer to create new OS/DR/VIP instances**.
9. Click **Save**, then click **Save** again to confirm.
10. Return to the Permission Set Overview page, and click **Object Settings**.
11. Grant guest users read access to the Omni Data Transformations object.
    1. Select the Object Name.
    2. Click **Edit**.
    3. In Object Permissions, select **Read**.
    4. In Field Permission, select **Read Access** for all fields.
    5. Click **Save** .
    6. Repeat these steps for the following objects:
        
        - Omni Data Transformation Items
        - Omni Processes
        - Omni Process Elements
        - Omni Process Compilations
        - Omni UI Cards
    7. In Object Permissions, select **Read**.
12. Assign the Omnistudio Guest User permission set to the guest user.
    1. From Setup, enter Digital Experiences in the Quick Find box, then select **All Sites**.
    2. Click **Builder** for the site that contains the assessment component that you want to grant access to guest users.
    3. Select the **Settings** icon in the navigation panel and click **General**.
    4. In the Public Access section, select the checkbox **Guest users can see and interact with the site without logging in**.
    5. In the Guest User Profile section, click the link to Learn more about the guest user profile.
    6. On the user profile page, click **View Users**.
    7. Select the name of the guest user.
    8. Click **Edit Assignments** in the Permission Set Assignment section.
    9. Select **Omnistudio Guest User** in the available permission sets list, and select **Add** to move it to the enabled permission sets list.
    10. **Save** your work.

#### See Also

- [_Salesforce Help_: Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US)
- [_Salesforce Help_: Configure the Guest User Profile](https://help.salesforce.com/s/articleView?id=platform.rss_config_guest_user_profile.htm&type=5&language=en_US)
- [_Salesforce Help_: Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US)