---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d42ed851a9f71aa2a2925a7ce4ad3ab5e0c269ecb80e8792b57640a2ee03a580
title: Create Experience Cloud Site Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_create_external_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_create_external_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd363e0e7599ee36a724601a6ff9c257a078ba4971fbac5ee8b7bb1756181638
description: Create site users to access Experience Cloud sites.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create Experience Cloud Site Users

Create site users to access Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18179e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18179e81 ">To create or edit Customer Community, Customer Community Plus, or Partner
              Community users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18179e81 ">
              <p>Manage External Users</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Avoid using the Manage User permission for the sole
                    purpose of logging in to a site as a user because it also grants administrator
                    access to make organizational changes. These changes include managing portal
                    roles, viewing all portal profiles, enabling and disabling portal accounts, and
                    merging portal accounts and contacts.</div>
                </div>
              </div>
              <p>OR</p>
              <p>Manage External Users
                (Limited)</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="networks_create_external_users__note_nmb_24l_12c"><a name="networks_create_external_users__note_nmb_24l_12c"><!-- --></a><span class="slds-text-title_caps">Note</span> The Manage External Users (Limited)
                    permission allows you to only manage users you have Read and Write access
                    to.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18179e81 ">To create or edit Customer Community Plus or Customer Community users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18179e81 ">
              <p>Manage Customer Users</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> When creating customer users, the account that the new
                    contact is associated with must have an account owner that is assigned a
                    role.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18179e81 ">To create, edit, and delete profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18179e81 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18179e81 ">To log in as a partner or customer user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18179e81 ">
              <p>Manage External Users</p>
              <p>OR</p>
              <p>Manage External Users
                (Limited)</p>
              <p>OR</p>
              <p>Manage Customer Users</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> The
                    Manage Customer Users permission is on by default for standard users created
                    before Summer ‘18.</div>
                </div>
              </div>
              <p>AND</p>
              <div>
                <p>Edit on Accounts</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This permission isn’t
                      needed if the person logging in has a higher role than the partner or customer
                      user they’re logging in as. </div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18179e81 ">To log in as an experience user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18179e81 ">
              <p>Manage External Users</p>
              <p>OR</p>
              <p>Manage External Users
                (Limited)</p>
              <p>AND</p>
              <p>Edit on Accounts</p>
              <p>AND</p>
              <p>Be a member of the site
                they are trying access.</p>
              <p>OR</p>
              <p>Create and Setup
                Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configurations</p>
            </td>

          </tr>
        </tbody>
      </table>

1. If you’re creating a partner user, ensure that the account has been enabled as a Partner Account.
    1. In Lightning Experience, click the action dropdown, and then from the account detail page, select **Enable as Partner**.
    2. In Salesforce Classic, on the account detail page, click **Manage External Account** | **Enable as Partner**.
2. On the account’s contact related list, view or add the contact record for the person that you want to add to a site. When you create a partner or customer user, Salesforce creates a user record in your org with some details pre-populated from the contact record.
    1. In Lightning Experience, on the contact detail page, click the actions dropdown, and then select **Enable Partner User** or **Enable Customer User**.
    2. In Salesforce Classic, click **Manage External User** and either **Enable Partner User** or **Enable Customer User**.
3. Edit the user record, and assign the appropriate user license: Partner Community for partners and Customer Community or Customer Community Plus for customer users.
4. Select the appropriate profile and role for the partner or customer user.
5. If you haven’t activated the site to add the external user to, deselect **Generate new password and notify user immediately** so that users don’t receive a password before activation.
    
    - If you opt to notify the user immediately but the user isn’t a member of any active site, Salesforce doesn’t send the email.
    - You can send a welcome email with the login information by selecting the [**Send welcome email**](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&type=5&language=en_US) option when you activate a site.
    - If you don’t send a welcome email when you activate the site, you must manually send this information to the user.
6. Save your work.

Take a look at how you can create external users.

If you create new external users with the Manage External User (Limited) permission, you can use an apex trigger to automatically share the new user with an internal user.

- **[Considerations for Creating Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_create_ext_users_considerations.htm&release=264.0.0&type=5)**  
    All users who log into an Experience Cloud site must have a record in Salesforce. Their record is created either as a person account or as a contact connected to a customer or partner business account. External users are enabled from the contact record as a customer or partner user, depending on your business relationship.

#### See Also

- [Delegate Site Administration to an External User](https://help.salesforce.com/s/articleView?id=platform.networks_DPUA.htm&release=264.0.0&type=5 "Delegate the administration of your site to an external user to increase your site’s capacity for growth and reduce bottlenecks. External administrators can add, update, and disable members, and they can reset passwords and manage user permissions.")
- [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&release=264.0.0&type=5 "The following licenses are used for external users: Customer Community, Customer Community Plus, Partner Community, External Apps, External Identity, and Channel Account.")
- [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&release=264.0.0&type=5 "Use profiles and permission sets to manage site membership during the setup process. Adding a profile or permission to a site’s membership gives access to the site to users with that profile or assigned the permission set.")
- [Give External Experience Cloud Site Members Login Information](https://help.salesforce.com/s/articleView?id=platform.faq_communities_external_member_login_info.htm&release=264.0.0&type=5 "External users get their login credentials in welcome emails from an Experience Cloud site.")
- [Reset an External User’s Password for Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=platform.networks_external_user_password.htm&release=264.0.0&type=5 "An external user's password can be reset either by the user or by the administrator of the org hosting the site.")
- [Upgrade Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.networks_upgrade_licenses.htm&release=264.0.0&type=5 "Upgrading an Experience Cloud user license allows you to give them access to more data within your site. With the right combination of permissions via the user’s new license, profile, role, and permission sets, you can preserve the user’s record and Chatter history.")
- [Partner User Roles](https://help.salesforce.com/s/articleView?id=platform.networks_partner_roles_overview.htm&release=264.0.0&type=5 "When you enable the first external user on a partner account, a user role hierarchy is created for that account. This role hierarchy rolls up to the account owner (typically, the channel manager). The three roles in this hierarchy are Partner User, Partner Manager, or Partner Executive. When you create contacts on the partner account and convert them to external users, assign one of these roles to them.")
- [Customize Email Sent from Experience Cloud Sites for Email Verification](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&type=5&language=en_US)