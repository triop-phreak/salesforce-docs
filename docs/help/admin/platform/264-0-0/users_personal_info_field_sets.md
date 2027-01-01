---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6184fc6215ef1207744f6bb16c3c306890f801004efc0a91dca6a02fdf4b2e5
title: Configure Enhanced Personal Information Management Using Field Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_personal_info_field_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_personal_info_field_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88f25f674cdccdeeed44d56e050b3014f7f133026d2d64fd18c0615b3055b450
description: Enhanced Personal Information Management conceals personal information fields from authenticated external users on Experience Cloud sites. If your org enabled this feature in Spring '22 or later, use the PersonalInfo_EPIM field set to control which user fields are hidden.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Configure Enhanced Personal Information Management Using Field Sets

Enhanced Personal Information Management conceals personal information fields from authenticated external users on Experience Cloud sites. If your org enabled this feature in Spring '22 or later, use the PersonalInfo\_EPIM field set to control which user fields are hidden.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69913e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69913e81 ">To enable hiding of personal information:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69913e81 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69913e81 ">To view hidden personal information:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69913e81 ">View Concealed Field Data</td>

          </tr>
        </tbody>
      </table>

Fields in the PersonalInfo\_EPIM field set are concealed from authenticated external users; fields not in the set are visible. To configure field masking for guest users, see [Configure Independent Guest Field Masking](https://help.salesforce.com/s/articleView?id=platform.users_personal_info_guest_field_sets.htm&release=264.0.0&type=5 "Use field sets to control which user fields guest users can see separately from other external users, such as portal users. With Independent Guest Field Masking, guest users can't see the fields listed in the Guest_PersonalInfo_EPIM field set.").

1. From Setup, in the Quick Find box, enter User Management Settings, and then select **User Management Settings**.
2. Enable **Enhanced Personal Information Management**.
3. Click the PersonalInfo\_EPIM field set to review which user fields are classified as personal information and concealed from authenticated external users.
    
    By default, these fields are considered PII in the PersonalInfo\_EPIM field set.
    
     
    | PII Fields (Spring '22 and After) | Details |
    | --- | --- |
    | About Me |   |
    | Alias |   |
    | City | Included in field set only; component of Address |
    | Company Name |   |
    | Country | Included in field set only; component of Address |
    | Department |   |
    | Division |   |
    | Email |   |
    | Email Sender Address |   |
    | Email Sender Name |   |
    | Email Signature |   |
    | Employee Number |   |
    | Extension |   |
    | Fax |   |
    | First Name | Included in field set only; component of Name |
    | Geocode Accuracy | Included in field set only; component of Address |
    | Last Name | Included in field set only; component of Name |
    | Latitude | Included in field set only; component of Address |
    | Longitude | Included in field set only; component of Address |
    | Manager |   |
    | MobilePhone |   |
    | Name |   |
    | Postal Code | Included in field set only; component of Address |
    | SAML Federation ID |   |
    | State | Included in field set only; component of Address |
    | Street | Included in field set only; component of Address |
    | Title |   |
    | User Photo badge text overlay |   |
    | Username |   |
    
    Specify which components of a user's name or address to hide. For example, to make your users' first names visible, hide Last Name only.
4. To customize the user fields that are concealed, add them to the PersonalInfo\_EPIM field set.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)
    
    Important Classify only fields that contain PII. [System fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/system_fields.htm), formula fields, the Default Currency ISO Code field, and the Information Currency field also aren't supported.
    
    1. In Object Manager, select **User**.
    2. Click **Field Sets**, and then select **PersonalInfo\_EPIM**.
    3. Drag the field into the PersonalInfo\_EPIM field set.
    4. Save your work.

#### See Also

- [Create and Edit Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US)
- [Personal User Information Policies and Timelines](https://help.salesforce.com/s/articleView?id=platform.users_personal_info_timeline.htm&release=264.0.0&type=5 "To protect your external users’ data, Salesforce introduced security settings that let you control personal user information visibility. Use this topic as a starting point to understand all the security improvements and updates, including timelines for enforcement and how to prepare for the changes.")