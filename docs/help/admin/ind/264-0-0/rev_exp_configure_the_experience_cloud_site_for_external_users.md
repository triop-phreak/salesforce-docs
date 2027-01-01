---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbe9f083912aca9a1e2265f6917983c4aa1dfb5f63f304e9cb4cfcbb8a524841
title: Configure the Experience Cloud Site for External Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_exp_configure_the_experience_cloud_site_for_external_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_exp_configure_the_experience_cloud_site_for_external_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfcde3ed4241ee90cb07be45e85b44e6d8a99c03075205a614cf15c689dac418
description: Create and activate the site (or sites) your partners and customers will use to reach their Revenue Cloud data.
products:
  - Revenue Cloud
release: "264"
---
# Configure the Experience Cloud Site for External Users

Create and activate the site (or sites) your partners and customers will use to reach their Revenue Cloud data.

Refer to [Supported Experience Cloud Templates](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_setup_supported_experience_cloud_templates.htm&language=en_US) to confirm your chosen template supports the Revenue Cloud functional areas you plan to expose.

1. From Setup, in the Quick Find box, search for and select **All Sites**.
2. Click **New**, choose a supported template (such as Build Your Own (Aura), Partner Central, or Customer Account Portal), and click **Get Started**.
3. Enter a site name and URL, then click **Create**.
4. On the All Sites page, click **Workspaces** next to your site, select **Administration**, and then select **Members**.
    
    Move your cloned partner or customer profiles from Available Profiles to Selected Profiles.
5. Select Settings, and click **Activate**.

Active partner and customer users receive an email with the site link and login credentials. If unauthenticated visitors also need limited access, such as letting prospective customers or partners browse pricing before logging in, complete the steps in [Assign Permissions to Your Site's Guest Profile](https://help.salesforce.com/s/articleView?id=ind.rev_exp_assign_permissions_to_your_site_s_guest_user_profile.htm&language=en_US).