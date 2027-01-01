---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3d84f3b38d9f56cc4a015873da2ba44f306befc8cd8f1156b559df17a44bd03
title: Give Secure Access to Unauthenticated Users with the Guest User Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_public_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_public_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce3a857fe9da6295e60ab65625d2464816241590577115f08434738a183d46d8
description: Use a guest user profile to control public access to data, content, and objects in your site that don't require authentication. For example, you can create a customer support community where existing and potential customers can view public discussions, known issues, and solutions posted by other members or support without logging in.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Give Secure Access to Unauthenticated Users with the Guest User Profile

Use a guest user profile to control public access to data, content, and objects in your site that don't require authentication. For example, you can create a customer support community where existing and potential customers can view public discussions, known issues, and solutions posted by other members or support without logging in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37089e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37089e81 ">To enable public access to content on a public site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37089e81 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is a member of the site</p>
            </td>

          </tr>
        </tbody>
      </table>

When you create an Experience Cloud site, Salesforce creates a profile, a user record, and sharing mechanisms that are available only to guest users, regardless of whether the site is configured for public access. Each public community, portal, or site uses this guest user profile and record to let unauthenticated users browse the site. All guest visitors to a public site share the same guest user record (one per site) and have the same access level.

For instance, let’s say you have three communities or portals set up in your Salesforce org. Each community or portal has its own guest user profile and guest user record.

Here’s how it works.

- Community—> Guest User Profile 1 —> Community Site Guest User
- Portal—> Guest User Profile 2 —> Portal Site Guest User
- Site—> Guest User Profile 3 —> Site Guest User

A guest user has access to certain pages in your community, portal, or site as long as the site is active in your org. For example, guest users can always see login and login error pages in your site.

Sharing data with guest users should be a careful and considerate process. Salesforce defaults are the most restrictive they can be for guest users, and it's up to you to decide to share data with guests or not. To secure your site for guest users, consider all the use cases and implications and implement security controls that you think are appropriate for the sensitivity of your data.

See the different Salesforce user types in action in this video.

- **[Secure Guest Users’ Sharing Settings and Record Access](https://help.salesforce.com/s/articleView?id=platform.networks_secure_guest_user_sharing.htm&release=264.0.0&type=5)**  
    Secure the access that unauthenticated guest users have to your org’s data.
- **[Review Guest User Object, Record, and Field Access for Sites](https://help.salesforce.com/s/articleView?id=platform.networks_guest_user_access_verification.htm&release=264.0.0&type=5)**  
    When you allow public access to your Experience Cloud sites, make sure that unauthenticated guest users are able to access only the data that you want them to access. Use the Guest User Sharing Rule Access Report page in Setup to quickly see what objects, records, and fields are accessible to your guest users using guest user sharing rules. Experience Cloud sites are used in many ways. While the Guest User Sharing Rule Access Report page evaluates your configuration and flags potentially misconfigured sharing rules, only you know your site’s business needs. Carefully decide which records and fields are accessible to your guest users.
- **[Configure the Guest User Profile](https://help.salesforce.com/s/articleView?id=platform.rss_config_guest_user_profile.htm&release=264.0.0&type=5)**  
    Before publishing your Experience Cloud site with public access enabled, configure the guest user profile so that your customers can view and interact with your site without logging in.
- **[Configure the Site Guest User Record](https://help.salesforce.com/s/articleView?id=platform.networks_access_guest_user_record.htm&release=264.0.0&type=5)**  
    Each time an Experience Cloud site is created, Salesforce creates a guest user profile and a site guest user record. The site guest user record is the only user record associated with the guest user profile.

#### See Also

- [Configure Settings in Your Administration Workspace](https://help.salesforce.com/s/articleView?id=experience.networks_customize_miscellaneous.htm&type=5&language=en_US)
- [_Apex Developer Guide_: Methods Available to Experience Cloud Guest Users](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_public_communities.htm)