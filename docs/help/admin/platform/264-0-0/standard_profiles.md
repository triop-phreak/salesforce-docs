---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4af8bae64411ab5f5ba772f7934824a124253b392e19c3657a6f09bec34e48da
title: Standard Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/standard_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.standard_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 499b11926864c8873f9f1bf813077a7a83f229e05879291abac19bd2f35eda7f
description: Every Salesforce org includes standard profiles that you can assign to users. Edits to standard profiles are limited to certain settings.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Standard Profiles

Every Salesforce org includes standard profiles that you can assign to users. Edits to standard profiles are limited to certain settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Your edition determines which standard profiles are available.</td></tr></tbody></table>

Every org includes standard profiles. In Professional, Enterprise, Unlimited, Performance, and Developer Editions, you can use standard profiles or create, edit, and delete custom profiles. In orgs where you can’t create custom profiles, such as Contact Manager and Group Editions, you can assign standard profiles to your users, but you can’t view or edit them.

You can’t edit object or user permissions in standard profiles, but you can edit field permissions and all other access settings.

The following table lists commonly used permissions in standard profiles.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69325e67">Profile Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69325e70">Available Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">System Administrator</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">Can configure and customize the application. Has access to all functionality that
              doesn’t require an extra license. For example, administrators can’t manage campaigns
              unless they also have a Marketing User license. Can manage price books and
              products.</td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Standard Platform User</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">Can use custom AppExchange apps developed in your org or installed from
              AppExchange. In addition, can use core platform functionality such as accounts,
              contacts, reports, dashboards, and custom tabs.</td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Standard Platform One App User</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">Can use one custom AppExchange app developed in your org or installed from
              AppExchange. The custom app is limited to five tabs. In addition, can use core
              platform functionality such as accounts, contacts, reports, dashboards, and custom
              tabs. </td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Standard User</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">Can create and edit most major types of records, run reports, and view the org's
              setup. Can view, but not manage, campaigns. Can create, but not review,
              solutions.</td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Minimum Access - API Only Integrations</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">
              <p>Grants access to Salesforce only through the API. Assign more permissions to a
                user though permission sets. Replaces the deprecated Salesforce API Only System Integrations user profile, which isn't available in newly provisioned orgs.
              </p>
              <p style="margin-bottom:0;">For more information about using this profile for
                integration users, see <a href="https://help.salesforce.com/s/articleView?id=platform.integration_user.htm&amp;type=5&amp;language=en_US" target="_blank">Give Integration Users API Only
                  Access</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Customer Community User</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d69325e70 ">Can log in via an Experience Cloud site. Your site settings and
              sharing model determine their access to tabs, objects, and other features. </td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Customer Community Plus User</td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Partner Community User</td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">
              <span id="standard_profiles__partner_user_profile_name"><a name="standard_profiles__partner_user_profile_name"><!-- --></a>Partner User</span>
            </td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">Can log in via a partner portal or an Experience Cloud site.</td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Solution Manager</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">Can review and publish solutions. Also has access to the same functionality as
              the Standard User.</td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Marketing User</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">Can manage campaigns, create letterheads, create HTML email templates, manage
              public documents, and add campaign members and update their statuses with the Data
              Import Wizard. Also has access to the same functionality as the Standard User.</td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Contract Manager</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">Can create, edit, activate, and approve contracts. This profile can also delete
              contracts as long as they aren’t activated.</td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Read Only</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The Read Only standard profile was converted to a custom profile in
                    existing Salesforce orgs with the rollout of the Summer ’21 release. This change
                    allows you to edit permissions and rename the profile. New orgs created in Spring
                    ’21 and later don’t have the Read Only standard profile, but these orgs can use the
                    Minimum Access profile and assign custom permission sets to grant users read access
                    as required. For more information, see the knowledge article, <a href="https://help.salesforce.com/apex/HTViewSolution?urlname=Read-Only-Profile-Conversion-to-Custom-Profile&amp;language=en_US" target="_blank">Read Only Profile Conversion to Custom
                      Profile</a>.</div>
                </div>
              </div>
              <p style="margin-bottom:0;">Can view the org’s setup, run and export reports, and view,
                but not edit, other records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Chatter Moderator User</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">
              <p><span id="standard_profiles__ChatterModeratorAccess"><a name="standard_profiles__ChatterModeratorAccess"><!-- --></a>Can log in to Chatter. Can access all standard
                  Chatter people, profiles, groups, and files.</span> This user can also:</p>
              <ul>
                <li>Activate and deactivate other Chatter Free users and moderators</li>
                <li>Grant and revoke moderator privileges</li>
                <li>Delete posts and comments that they can see</li>
                <li>Edit their own posts and comments</li>
              </ul>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> <span id="standard_profiles__ChangeModeratorProfile-note"><a name="standard_profiles__ChangeModeratorProfile-note"><!-- --></a>Changing a user's profile from Chatter
                      Moderator User to Chatter Free User removes moderator privileges in
                      Chatter.</span></div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Minimum Access - Salesforce</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">Grants the least privileges in the Salesforce platform. It includes Access
              Activities, Chatter Internal User, Lightning Console User, and View Help Link
              permissions. Users with this profile can also access objects that are accessible to
              all users. Follow data security best practices to assign this profile, and then add
              more permissions for the user through permission sets and permission set groups. </td>

          </tr>
          <tr class="">
            <td data-label="Profile Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e67 ">Site.com Only User</td>

            <td data-label="Available Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d69325e70 ">
              <p>Can only log in to the Site.com app. Each Site.com Only user also needs a
                Site.com Publisher feature license to create and publish sites, or a Site.com
                Contributor feature license to edit the site’s content.</p>
              <p>This user can also:</p>
              <ul>
                <li>Use one custom app with up to 20 custom objects</li>
                <li>Access the Content app, but not the Accounts and Contacts objects</li>
                <li>Create unlimited custom tabs</li>
              </ul>
              <p style="margin-bottom:0;">Only available with the Site.com Only user license.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&release=264.0.0&type=5 "Profiles define default settings for users. When you create users, you assign a profile to each one.")
- [User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&release=264.0.0&type=5 "User permissions specify what tasks users can perform and what features users can access. For example, users with the View Setup and Configuration user permission can view Setup pages, and users with the API Enabled user permission can access any Salesforce API.")