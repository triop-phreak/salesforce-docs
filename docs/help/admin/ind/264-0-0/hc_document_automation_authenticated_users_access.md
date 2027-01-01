---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a34d4895ec943d659d793f85cf72258bbc2e6a206153a0040c74c9ef68bc167
title: Give Authenticated Users Access to Intelligent Document Automation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_document_automation_authenticated_users_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_document_automation_authenticated_users_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4a86c6c9694f697f61c6df63426c42229ea4dc70cb6c522de93ba85dbcd59c4
description: Authenticated users require a custom profile, permission sets, and object access to upload documents using Intelligent Document Automation on an Experience Cloud site.
products:
  - Health
release: "264"
---
# Give Authenticated Users Access to Intelligent Document Automation

Authenticated users require a custom profile, permission sets, and object access to upload documents using Intelligent Document Automation on an Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                and Health Cloud Customer Community or Health Cloud Customer Community Plus
                licenses.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d211103e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211103e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211103e66 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211103e66 ">To create profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211103e66 ">Manage Profiles and Permission sets</td>

          </tr>
        </tbody>
      </table>

To allow your authenticated users to log in to an Experience Cloud site and upload documents, create a community user profile by cloning the standard Customer Community Plus User profile. These instructions assume you’re working with the enhanced profile user interface.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the Customer Community Plus User profile, click **Clone**.
3. Enter a name for the profile. We suggest Document Automation Portal User.
4. **Save** your work.
5. On the profile, click Object Permissions.
6. Select Read, Create, Edit, and Delete access for the **Received Document** and Read, Create, and Edit access **Received Document Type** objects.
7. **Save** your work.
8. Assign the profile to users.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**,
    2. Next to the username, click **Edit**.
    3. Select the profile you created.
    4. **Save** your work.
9. Assign permission sets to users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **Intelligent Document Workspace for Experience Cloud Users**.
    3. Click **Manage Assignments**.
    4. Click **Add Assignment**.
    5. Select the users who need the permission set.
    6. Click **Next**.
    7. Click **Assign**.
    8. Repeat these steps for the **Document Checklist** permission set.
10. Add the profile to your Experience Cloud Site.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Click **Workspaces** next to your site.
    3. Select **Administration**.
    4. Select **Members**.
    5. In Available Profiles, move the profile you created to Selected Profiles.
    6. **Save** your work.

#### See Also

- [_Salesforce Help_: Authenticate Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=experience.networks_authentication_options.htm&type=5&language=en_US)
- [_Salesforce Help_: Control User Access to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_create_community_profiles.htm&type=5&language=en_US)
- [_Salesforce Help_: Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US)