---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9da6c2f4ba1ab9a05f9c18949fd39b3778e7e47f716e744fcb1074cd0192ce32
title: Financial Services Cloud Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f157c75e7c35b2c0cde808c8609b0a5b02583987a82544de392da97f0f561a01
description: Provide partners and customers with access to Financial Services Cloud through Experience Cloud licenses for external users. With Experience Cloud, you can give access to a client’s profile, including account details, financial accounts, and more. An advisor, client, or customer can access client account information in a site.
products:
  - Financial Services
release: "264"
---
# Financial Services Cloud Experience Cloud Sites

Provide partners and customers with access to Financial Services Cloud through Experience Cloud licenses for external users. With Experience Cloud, you can give access to a client’s profile, including account details, financial accounts, and more. An advisor, client, or customer can access client account information in a site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To set up Financial Services Cloud Experience Cloud sites, make sure that you have user licenses for Financial Services Cloud and Experience Cloud. Community user licenses and profiles are used in Experience Cloud sites.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important All the Financial Services Cloud for Experience Cloud licenses have a corresponding permission set license for each version so that new capabilities can be added to each license as appropriate. The new licenses are:

- Financial Services For Customer Community
- Financial Services For Customer Community Login
- Financial Services For Customer Community Plus
- Financial Services For Customer Community Plus Login
- Financial Services For Partner Community
- Financial Services For Partner Community Login

These licensing changes don’t impact existing capabilities. Relevant permissions are carried over to the new permission set licenses. New Financial Services Cloud capabilities are added only to the new permission set licenses so make the updates to access new features. Note that the old permission sets can no longer be assigned to users.

Reassign the new permission set licenses to your users.

Assign the new permission set licenses to your users. Next, unassign the **Financial Services Community** and **Financial Services Community Extension** permission sets. Then, unassign the **Financial Services Community** and **Financial Services Community Extension** permission set licenses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You can perform this operation in Setup or by using Data Loader for bulk assignment. For information on using Data Loader to bulk assign permissions, see [Bulk-Assign Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.admin_bulk_psl_assign.htm&type=5&language=en_US). The context for this procedure is Health Cloud but the process is the same for Financial Services Cloud.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important If you have custom code that automatically manages the assignment of permission set licenses for Experience Cloud users, update the custom code to use the new permission set licenses.

Configure a partner site, a customer site, or both, depending on your users’ needs.

If you configure a single site and provide access to partner and customer site users, create page variations for each user profile. Members of this site use the same URL, but partner and customer users see different home pages, each tailored with the Financial Services Cloud components relevant to their needs.

## Explore and Learn

Watch this video to get quick tour of Financial Services Client Portal.

If you aren’t able to watch the video in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png) Get to Know Financial Services Client Portal](https://salesforce.vidyard.com/watch/RgPRhzyGu7JD1R2mnoh5tj).

- **[Configure a Partner Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_community_members.htm&release=264.0.0&type=5)**  
    The Financial Services Cloud managed package includes an Advisor Partner Community profile and permission set to let you expose account details and financial accounts information to your independent advisors. You can then create custom pages for your Experience Cloud site with Experience Builder so that independent advisors can access Financial Services Cloud information.
- **[Create a Self-Service Financial Services Client Portal](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fsc_portal_create.htm&release=264.0.0&type=5)**  
    Work with a Financial Services Client Portal Experience Builder template to create a self-guided loan application and financial account experience for your customers. Perform initial setup and branding, configure components, and then deploy a working portal to your sandbox in about 30 minutes.
- **[Financial Services Cloud Experience Cloud Permission Sets](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_experience_cloud_permission_sets.htm&release=264.0.0&type=5)**  
    Give Experience Cloud users access to Financial Services Cloud features by assigning Financial Services Cloud Experience Cloud permission sets.
- **[Create an Advisor Partner Site User Profile](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_advisor_partner_profile.htm&release=264.0.0&type=5)**  
    Create a profile for independent advisors by cloning the Partner Community User profile. This cloned profile becomes the baseline that grants independent advisors access to Financial Services Cloud features.
- **[Enable Advisor Partner Community Permissions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_advisor_partner_profile_perms.htm&release=264.0.0&type=5)**  
    Enable required permissions and field-level security settings for the Advisor Partner Community User profile so independent advisors can access Financial Services Cloud features.
- **[Create an Advisor Partner User to Access Financial Services Cloud Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_external_user.htm&release=264.0.0&type=5)**  
    Configure a contact as an advisor partner user so that the contact can access the Financial Services Cloud Experience Cloud site.
- **[Set Up a Customer Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_customer_community.htm&release=264.0.0&type=5)**  
    Empower customers with Financial Services Cloud Experience Cloud sites.
- **[Configure a Customer Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_customer_community.htm&release=264.0.0&type=5)**  
    The Financial Services Cloud managed package includes Customer Community profiles and a permission set to let you expose account details and financial accounts information to Experience Cloud site users. You can then create custom pages for your site with Experience Builder, so that site users can access Financial Services Cloud information.
- **[Create a Customer Community User Profile for Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_customer_community_user_profile.htm&release=264.0.0&type=5)**  
    Create a profile for site users by cloning a community user profile. This cloned profile becomes the baseline that grants site users access to Financial Services Cloud features.
- **[Enable Customer Community Permissions to Access Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_customer_community_perms.htm&release=264.0.0&type=5)**  
    Enable the Customer Community Read Only permission set to provide the permissions and field-level security settings that customer site users need to access Financial Services Cloud.
- **[Create a Customer User to Access Financial Services Cloud in Experience Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_customer_community_user.htm&release=264.0.0&type=5)**  
    Create a customer user and assign the required permissions to enable access to Financial Services Cloud in Experience Cloud customer sites.

#### See Also

- [_Salesforce Help_: Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US)