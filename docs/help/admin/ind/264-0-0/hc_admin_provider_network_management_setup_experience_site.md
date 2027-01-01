---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f21c46c4972925ff215acfbf8354b646a45cb2d6bce303ee373ad712567be00a
title: Set Up an Experience Cloud Site for Provider Network Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_setup_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_setup_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 135138d2dd8eedc5149fd04672e1857acee0ad3e04294236db8e7bfe294b2901
description: Build an Experience Cloud site for your providers to use Omnistudio-based processes to register with a payer’s network, nominate a peer provider, create referrals, or perform the credentialing process.
products:
  - Health
release: "264"
---
# Set Up an Experience Cloud Site for Provider Network Management

Build an Experience Cloud site for your providers to use Omnistudio-based processes to register with a payer’s network, nominate a peer provider, create referrals, or perform the credentialing process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and
              Health Cloud for Experience Cloud Sites</p>
          </td>

        </tr>
      </tbody>
    </table>

**Prerequisites**:

- Enable Digital Experiences
- Select **Allow using standard external profiles for self-registration, user creation, and login** under Digital Experience Settings
- Ensure you have these org-wide licenses and permissions:
    - Health Cloud for Experience Cloud Sites permission set license
    - Omnistudio Runtime for Communities permission set license
    - Provider Network Management for Experience Cloud Sites permission set

- **[Build an Experience Cloud Site for Your Providers](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_build_experience_site.htm&release=264.0.0&type=5)**  
    Set up an Experience Cloud site for your providers, and then embed the required Omniscripts and Flexcards for the providers to complete their enrollment in the payer network. New or peer providers can complete the registration or nomination process without logging into the portal. They have an option to use their 10-digit unique National Provider Identifier (NPI) number to pre-fill information and streamline the registration process. Registered providers must log in to complete the credentialing process.
- **[Provider Network Management for Site Users](https://help.salesforce.com/s/articleView?id=ind.admin_pnm_siteusers.htm&release=264.0.0&type=5)**  
    Give site users access to Provider Network Management to help them easily manage their provider networks and contract payment terms.
- **[Create a User Profile for Your Provider Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_site_user_profile.htm&release=264.0.0&type=5)**  
    Create a user profile for your Provider Experience Cloud site and assign the required permissions to that profile. Use this profile to manage the site membership. All site members can then log in to the site and complete the credentialing process.
- **[Configure Field Level Security for Provider Network Management Profiles](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_field_level_security.htm&release=264.0.0&type=5)**  
    Enable field level security on a profile-by-profile basis to restrict your users from viewing or editing specific fields. Give appropriate access permissions on standard and custom fields for the Network Express Community User and System Administrator profiles to help your users handle the provider enrollment process without issues.
- **[Add Members to the Provider Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_site_members.htm&release=264.0.0&type=5)**  
    Use profiles and permission sets to manage the membership of your Experience Cloud site for providers. By adding permissions and the Network Express Community User profile to the site, all users assigned with the profile and permissions become members of the site and gain access to it. Site members can then log in and access the site's authenticated pages to complete the credentialing process.
- **[Assign Permissions to the Provider Experience Cloud Site Guest User Profile](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_set_guest_profile.htm&release=264.0.0&type=5)**  
    Help guest users such as new or peer providers to complete the registration or nomination process by assigning the required permissions to the guest user profile for your provider portal. Guest users can then access the unauthenticated Join Our Network page of the portal and can complete the required processes without logging in.
- **[Enable Sharing Settings for Your Provider Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_sharing_settings.htm&release=264.0.0&type=5)**  
    Enable sharing settings for objects so that your site users (new or recruited providers) can access records that recruitment specialists create during the recruitment process. Specify the rule criteria for sharing records and select the users with whom the data must be shared.
- **[Set up reCAPTCHA for Your Provider Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_setup_captcha.htm&release=264.0.0&type=5)**  
    Set up reCAPTCHA in the Experience Cloud sites to ensure that the provider applications are filled in by humans, not bots.
- **[Configure an Email Template for Your Provider Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_setup_email_template.htm&release=264.0.0&type=5)**  
    Use email templates to save time and standardize the emails that you send to your users. Set up an email template to define the format for the welcome email that you send to new provider users who are ready to start the credentialing process. The email contains the login details for the provider to access the portal and fill out the credentialing application form.

#### See Also

- [_Salesforce Help_: Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US)