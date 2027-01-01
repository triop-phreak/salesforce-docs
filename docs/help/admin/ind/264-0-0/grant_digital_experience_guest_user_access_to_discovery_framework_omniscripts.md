---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61948952a281d711da7b9cfce2eabac6ae375f6ee3080f4238c7fbc7af403691
title: Create and Assign Guest User Permissions for Discovery Framework Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grant_digital_experience_guest_user_access_to_discovery_framework_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grant_digital_experience_guest_user_access_to_discovery_framework_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec85de4288e55c6c7d550bd3806a5964c463b5405933fb3da936c33b356028bd
description: Enable guest users to access Discovery Framework–based Omniscript assessments on Experience Cloud sites.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create and Assign Guest User Permissions for Discovery Framework Access

Enable guest users to access Discovery Framework–based Omniscript assessments on Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2638e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2638e65 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2638e65 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2638e65 ">To edit permission set assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2638e65 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND an experience admin,
                publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create an Omnistudio Permission Set

Create an custom permission set provides to read-only Ominstudio access to Experience Cloud site guest users.

See [Create an Omnistudio Permission Set for Digital Experience Guest Users](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_permission_set_for_digital_experience_guest_users_7532.htm&type=5&language=en_US).

## Create an Industries Assessment Permission Set

Create a permission set that provides Discovery Framework access to Experience Cloud site guest users.

1. From Setup, enter Perm in the Quick Find box, then select **Permission Sets**.
2. Click **New**.
3. Enter a Label.
    
    For example, Industries Assessment Guest User. By default, API Name is the same as the Label.
4. Select the appropriate license for your cloud.
    
    For example, select **Industries Assessment** for Nonprofit cloud. See [Discovery Framework Editions and Permissions](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&language=en_US)
5. On the Permission Set Overview page, click **System Permissions**, then click **Edit**.
6. Select **Grant access to Discovery Framework-specific objects and fields**, then click **Save**.
7. Edit Object Permissions for Assessment, Assessment Question, and Assessment Question Response objects.
    
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. On the All Sites page, click **Builder** next to the site for which you want to configure guest access.
    3. In Experience Builder, click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/discovery_framework/images/settings_icon.png).
    4. Under Settings, select the **General** tab, and then under Public Access, select **Guest users can see and interact with the site without logging in**.
    5. Under Guest User Profile, click the guest user profile link.
        
        ![The General settings page with Public Access selected and the Guest User Profile highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/discovery_framework/images/discovery_framework_experience_cloud_site_permission_set_create.png)
    6. Click **Edit**.
    7. Under Standard Object Permissions, assign these access levels for the assessment objects:
        
         
        | Object Name | Permissions |
        | --- | --- |
        | Assessments | Read, Create |
        | Assessment Questions | Read |
        | Assessment Question Responses | Read, Create |
    8. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/images/icon_note.png)
    
    Note You can grant create or read access to records, but they will not be able to see or interact with those records unless sharing rules are enabled for the objects.

## Assign the Permission Sets to Site Guest Users

Assign the Omnistudio Guest User and the Industries Assessment permission sets to Experience Cloud Site guest users so that they can use Discovery Framework components.

1. From Setup, enter All Sites in the Quick Find box, then select **All Sites**.
2. Click **Builder** for the site you want to grant access to guest users.
3. Select the settings icon in the navigation panel, and click **General**.
4. In the Public Access section, select **Guest users can see and interact with the site without logging in**.
5. In the Guest User Profile section, click the link to the guest user profile.
6. On the user profile page, click **View Users**.
7. Select the name of the guest user.
8. In the Permission Set Assignments section, click **Edit Assignments**.
9. From the Available Permission Sets list, select the permission sets and to move them to the Enabled Permission Sets list.
10. Click **Save** and confirm assignment under the Permission Set Assignments section of the user profile page.

#### See Also

- [Control Public Access to Your Experience Builder Sites](https://help.salesforce.com/s/articleView?id=platform.community_builder_page_access_settings.htm&type=5&language=en_US)
- [Grant Digital Experience Guest Users Omnistudio Access](https://help.salesforce.com/s/articleView?id=xcloud.os_grant_digital_experience_guest_users_omnistudio_access_7519.htm&type=5&language=en_US)