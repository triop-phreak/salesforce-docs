---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bcc00a255ff73c0c676ec16d7b4ca6dffcc0c4a96d49299a1a3ecbdeec8f926
title: Prepare to Set Up Partner and Customer Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_exp_prepare_to_set_up_partner_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_exp_prepare_to_set_up_partner_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d16576465ae7a9be9555ffd08db10d46b2211d62d565a088e18dad11fde8f6ec
description: "Before you configure partner or customer access to Revenue Cloud, verify your licenses and define the scope of access your external users need:"
products:
  - Revenue Cloud
release: "264"
---
# Prepare to Set Up Partner and Customer Access

Before you configure partner or customer access to Revenue Cloud, verify your licenses and define the scope of access your external users need:

- From Setup, go to Company Information and confirm that your org has **Partner Community** or **Customer Community Plus** licenses available (including login-based variants, if applicable). If you don't see them, contact your Salesforce account executive.
- Confirm whether your org has Revenue Cloud Advanced (RCA), Revenue Cloud Billing (RCB), or both. Your licensed modules determine which rows in the setup table apply and which module permissions you include when [creating your custom permission set](https://help.salesforce.com/s/articleView?id=ind.rev_exp_create_the_custom_permission_set_for_revenue_cloud.htm&language=en_US).
- Decide which capabilities your partners and customers need within those licensed modules, such as viewing quotes, placing self-service orders, or viewing invoices.

After you confirm your prerequisites, configure the following areas in Setup in sequence, and then assign the appropriate custom permission set to each partner or customer user so they can access quotes, orders, and invoices from your Experience Cloud site.

1. **[Enable Digital Experiences for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_exp_enable_digital_experiences_for_revenue_cloud.htm&release=264.0.0&type=5)**  
    Turn on Digital Experiences so you have a site to give your partners and customers access to their Revenue Cloud data.
2. **[Clone and Configure External User Profiles](https://help.salesforce.com/s/articleView?id=ind.rev_exp_clone_and_configure_a_partner_community_user_profile.htm&release=264.0.0&type=5)**  
    Clone standard profiles to give your partner and customer users a base identity tied to their respective licenses, before you layer on RCA or RCB access with custom Permission Sets.
3. **[Create Custom Permission Sets for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_exp_create_the_custom_permission_set_for_revenue_cloud.htm&release=264.0.0&type=5)**  
    Build a Permission Set that grants your Partner Community or Customer Community Plus users exactly the RCA or RCB capabilities they need (no more, no less) by module. Because Permission Sets are license-scoped, create one Permission Set for Partner Community and a separate Permission Set for Customer Community Plus if your org supports both.
4. **[Create Partner and Customer Community Users](https://help.salesforce.com/s/articleView?id=ind.rev_exp_create_partner_and_customer_community_users.htm&release=264.0.0&type=5)**  
    Set up the accounts, contacts, and user records your partners and customers will use to log in to the Experience Cloud site.
5. **[Configure the Experience Cloud Site for External Users](https://help.salesforce.com/s/articleView?id=ind.rev_exp_configure_the_experience_cloud_site_for_external_users.htm&release=264.0.0&type=5)**  
    Create and activate the site (or sites) your partners and customers will use to reach their Revenue Cloud data.
6. **[Assign Permissions to Your Site's Guest User Profile](https://help.salesforce.com/s/articleView?id=ind.rev_exp_assign_permissions_to_your_site_s_guest_user_profile.htm&release=264.0.0&type=5)**  
    Give unauthenticated visitors to your site limited, read-only access to Revenue Cloud data.
7. **[Configure Sharing Settings and Sharing Rules](https://help.salesforce.com/s/articleView?id=ind.rev_exp_configure_sharing_settings_and_sharing_rules.htm&release=264.0.0&type=5)**  
    Give Experience Cloud site users access to Revenue Cloud records, such as quotes, orders, invoices, and usage data, that a permission set alone doesn't expose.