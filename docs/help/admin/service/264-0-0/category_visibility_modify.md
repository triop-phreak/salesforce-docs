---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eec97faac6a9a169663cacc4d9800972ef802fc4b9b9d5f4574ffbba321b515
title: Edit Category Group Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/category_visibility_modify.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.category_visibility_modify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e4171aad88de9c7f0ac13396aae01d6675237d187c7ad10db014d24d212bc0a
description: You can edit your data category visibility.
products:
  - Service Cloud
release: "264"
---
# Edit Category Group Visibility

You can edit your data category visibility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20430e59">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e59 ">To view categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e59 ">View Data Categories in Setup</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e59 ">To manage data categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e59 ">
              <p>Manage Data Categories</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Data Categories in Setup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e59 ">To assign default category groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e59 ">Manage Data Categories</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e59 ">To modify category group visibility for users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e59 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. Go to the data category visibility settings page in Setup.
    
    - For roles: enter Roles in the Quick Find box, then select **Roles**.
    - For a role on the Customer Portal or partner portal: enter Users in the Quick Find box, then select **Users**.
    - For permission sets: enter Permission Sets in the Quick Find box, then select **Permission Sets**.
    - For profiles: enter Profiles in the Quick Find box, then select **Profiles**.
2. Open a data category group for edit.
    
    - For roles, in the Category Group Visibility Settings related list, click **Edit** next to the category group you want to modify.
    - For permission sets and profiles:
        1. Click a permission set or profile name.
        2. Click **Data Category Visibility**.
        3. Click **Edit** next to the data category group you want to assign.
3. Select a visibility setting.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:17.5%">
              <col style="width:82.5%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20430e218">Visibility Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20430e221">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Visibility Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e218 ">
                  <samp class="parmname">All Categories</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e221 ">
                  <span id="category_visibility_modify__visibility_all_description"><a name="category_visibility_modify__visibility_all_description"><!-- --></a>Users can see all
                    categories in the category group. This option is only
                    available for the topmost role in the role
                    hierarchy.</span>
                </td>

              </tr>
              <tr class="">
                <td data-label="Visibility Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e218 ">
                  <samp class="parmname">None</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e221 ">Users cannot see any categories in the category group.
                  <span id="category_visibility_modify__role_visibility_default"><a name="category_visibility_modify__role_visibility_default"><!-- --></a>When you create a category
                    group, its visibility is defaulted to
                    <samp class="parmname">None</samp>.</span>
                </td>

              </tr>
              <tr class="">
                <td data-label="Visibility Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e218 ">
                  <samp class="parmname">Custom</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20430e221 ">
                  <p>Users see your custom selection of categories. For roles,
                    you can choose from the categories that are visible to the
                    parent role. If the parent role's visibility changes to be
                    less than its child's visibility, the child role's category
                    visibility is reset to its parent's category
                    visibility.</p>
                  <p>To select categories, double-click the
                    category in the <samp class="parmname">Available
                      Categories</samp> box. Alternatively, select a
                    category and then click <strong class="uicontrol">Add</strong>.
                    Selecting a category implicitly includes its child and
                    parent categories as well. Categories that are grayed
                    out are not available for selection because their parent
                    has already been selected. </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When you customize
                        a role, permission set, or profile set to All
                        Categories, first remove <strong class="uicontrol">All</strong> from
                        the <samp class="parmname">Selected Categories</samp> box before
                        you select specific categories. </div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Save**.

Data Category Visibility Best Practices

- When you create a category group, its visibility is defaulted to None.
- When you grant visibility to a category, you also grant visibility to its child and parent categories. If you want to give access to all categories in a branch of the category hierarchy, select the top-level category All Categories.
- Users who are not assigned to a category’s visibility by role, permission set, or profile can only see uncategorized articles and questions unless:
    - The user has the “View all Data” permission.
    - A category group has been made visible to all users on the Default Data Category Visibility page in Setup.
- For role-based visibility, Customer Portal users and partner portal users inherit the role assigned to their account managers by default. You can change the category group visibility settings for each portal role.
- Keep your category groups deactivated to set up your category hierarchy and assign visibility. Until you manually activate a category group, it does not display in Salesforce Knowledge or your answers community
- For role-based visibility, always set up data category visibility in a top-down approach from the top of the role hierarchy down to the bottom. Give the highest roles the most visibility and give subordinate roles reduced visibility.