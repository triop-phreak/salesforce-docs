---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3abd0cac972f8e318fd4649b3a53fd023a5598ee4e97d39ad3188a615f579b92
title: Set Permissions and Make Objects Available to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_campus_finder_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_campus_finder_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8be059d22bf280f531f570faf41f4496480712cbc44140580f7c1a9018d2e867
description: Grant users access to Campus and Program Finder on your Experience Cloud site.
products:
  - Education
release: "264"
---
# Set Permissions and Make Objects Available to Users

Grant users access to Campus and Program Finder on your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, <strong class="uicontrol">Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d143845e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143845e74 ">To configure permissions and assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143845e74 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. Update the default [external](https://help.salesforce.com/s/articleView?id=platform.security_owd_external_setting.htm&type=5&language=en_US) and [internal](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&language=en_US) access for the Educational Institution Searchable Profile object to Public Read Only.
    
    The default external access sharing setting applies to site users with a Customer Community Plus license.
2. [Assign an Education Cloud permission set to Experience Cloud site guest users](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_an_education_cloud_permission_set_license_to_users.htm&release=264.0.0&type=5 "Users get different access to Education Cloud based on the license assigned to them.").
    1. For the Educational Institution Searchable Profile object, give guest users read access to all the fields.
    2. In the cloned copy of the Education Cloud Guest Access permission set, select these System Permissions: **Access Education Cloud as Guest** and **Use Criteria-Based Search and Filter for Experience Cloud**.
3. Make your Campus and Program Finder page publicly available.
    1. [Turn on Public Access to your page](https://help.salesforce.com/s/articleView?id=experience.community_builder_general_settings.htm&type=5&language=en_US).
        
        Turn on public access in your site settings so that unauthenticated users can see and interact with Campus and Program Finder.
    2. [Publish your site](https://help.salesforce.com/s/articleView?id=experience.community_designer_publish.htm&type=5&language=en_US).