---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87e63ea5ab39b298f8a5f2afa68eb3cad294c894822e7f6370c0b75a4eaa4ec9
title: Omnistudio Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_permission_sets_licenses_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59c7daab3467b3b06614026ff109ebe0556cc159ab77c1decb0e883ae0e8010a
description: Grant permissions to administrators to create and manage Omnistudio objects, such as Flexcards, Omniscripts, Integration Procedures, and Omnistudio Data Mappers. Grant consumers permission to view only Omniscript objects.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Permission Sets

Grant permissions to administrators to create and manage Omnistudio objects, such as Flexcards, Omniscripts, Integration Procedures, and Omnistudio Data Mappers. Grant consumers permission to view only Omniscript objects.

The Omnistudio managed package includes permission sets, a collection of settings and permissions that give users access to tools and functions in the package. These permission sets must be assigned to users to grant the necessary base-level access to create, read, edit, and delete records for each Omnistudio object.

For information on permission sets, see [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)

Important The Omnistudio Admin permission set license has been renamed Omnistudio and now includes two available permission sets: Omnistudio Admin and Omnistudio User.

To assign the permission sets, see [Set Up Permissions for an Omnistudio Standard User](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omnistudio_standard_user_permission_sets_6542_std.htm&release=264.0.0&type=5 "A standard user must be able to view and design Omniscript components. To provide access to a standard user, you use profiles and permission sets.").

To grant users Read access to Omnistudio objects through an Experience Builder site or off-platform, see [Set Up Permissions for an Omnistudio Experience Cloud Site User](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omnistudio_standard_permission_sets_for_experience_users_7169_std.htm&release=264.0.0&type=5 "Provide users with access to public-facing Omnistudio components while retaining object- and field-level security.").

## Omnistudio Permission Sets

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:45%">
          <col style="width:35%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73776e79">
              <p style="margin-bottom:0;">Permission Set</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73776e85">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73776e91">
              <p style="margin-bottom:0;">Object Permissions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73776e79 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Omnistudio Admin</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73776e85 ">
              <p style="margin-bottom:0;">Grants admins and designers full Create, Read, Update, and Delete (CRUD)
                access for Omnistudio objects.</p>
            </td>

            <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d73776e91 ">
              <p>Create, Read, Update, Delete. </p>
              <p style="margin-bottom:0;">Flexcards (Omni UI Card), Omniscripts (Omni Process), Data Mappers (Omni Data
                Transformation), Integration Procedures (Omni Process), and
                OmniGlobalAutoNumber</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d73776e79 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Omnistudio User</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73776e85 ">
              <p>Grants consumers Read access for Omnistudio objects, and Create access
                for Omniscript Saved Sessions.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <p>In Spring '22 and Summer ‘22, this permission set may not be present
                      by default. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_permission_set_group_for_standard_read_only_users_6591_std.htm&amp;release=264.0.0&amp;type=5" title="Depending on how you configure roles and sharing rules, your Omnistudio user can access specific features that are restricted. We recommend that only users with the Omnistudio license have access to the designers and perform actions such as building business processes. After creating an Omnistudio user assigned to the Omnistudio license, create a profile to enforce this limitation.">Create a Profile for an Omnistudio Standard User</a>.</p>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="Object Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d73776e91 ">
              <p>Read </p>
              <p>Flexcards (Omni UI Card), Omniscripts (Omni Process), Data Mappers (Omni Data Transformation),
                Integration Procedures (Omni Process), and OmniInteractionAccessConfiguration</p>
              <p>Read and Update</p>
              <p>OmniGlobalAutoNumber</p>
              <p> Create, Read, Update, Delete</p>
              <p style="margin-bottom:0;">Omniscript Saved Session</p>
            </td>

          </tr>
        </tbody>
      </table>

## Omnistudio Content Access

 
| Omnistudio content access | License and permission set required |
| --- | --- |
| Create and manage Omnistudio content | Omnistudio PSL and Omnistudio Admin permission set |
| View Omnistudio content in Lightning Experience | Omnistudio PSL and Omnistudio User permission set |
| View Omnistudio content in Experience Builder Aura sites as an authenticated user | Omnistudio Runtime for Communities PSL and custom permission set for authenticated user |
| View Omnistudio content in Experience Builder Aura sites as an unauthenticated/guest user | Omnistudio PSL and custom permission set for guest user |

- **[Set Up Permissions for an Omnistudio Standard User](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omnistudio_standard_user_permission_sets_6542_std.htm&release=264.0.0&type=5)**  
    A standard user must be able to view and design Omniscript components. To provide access to a standard user, you use profiles and permission sets.
- **[Set Up Permissions for an Omnistudio Guest User](https://help.salesforce.com/s/articleView?id=xcloud.os_grant_digital_experience_guest_users_omnistudio_access_7519_std.htm&release=264.0.0&type=5)**  
    Provide guest users with access to public-facing Omnistudio components while retaining object- and field-level security.
- **[Set Up Permissions for an Omnistudio Experience Cloud Site User](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omnistudio_standard_permission_sets_for_experience_users_7169_std.htm&release=264.0.0&type=5)**  
    Provide users with access to public-facing Omnistudio components while retaining object- and field-level security.
- **[Set Up Permissions for an Omnistudio Partner Experience Cloud Site User](https://help.salesforce.com/s/articleView?id=xcloud.os_permissions_partner_ec_user_std.htm&release=264.0.0&type=5)**  
    Establish a fully functional Partner Experience Cloud site setup with Omnistudio components, ensuring consistent configuration, role assignment, and testing readiness across all environments.
- **[Set Up Permissions for an Omnistudio Agent User](https://help.salesforce.com/s/articleView?id=xcloud.os_permissions_for_an_omnistudio_agent_user_std.htm&release=264.0.0&type=5)**  
    Provide users with access to Agentforce features for Omnistudio.
- **[Create a Permission Set for the Enhanced Runtime Performance Omnistudio Setting](https://help.salesforce.com/s/articleView?id=xcloud.os_perm_omniintaccessconfig_std.htm&release=264.0.0&type=5)**  
    If you've enabled Enhanced Runtime Performance in Omnistudio settings, create a permission set to let standard users access Omnistudio components based on their permissions.