---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fe17c324509549b6ab18c928a3bb325e138243f969c1917d8671d9014bd1836
title: Experience Cloud Setup Checklist in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_experience_cloud_checklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_checklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d75197f3686444fed9fd697a3fc7d4cf8fa432fc3176964d4834145c98ffc53
description: To successfully set up an Experience Cloud site for your manufacturing partners and customers, you must perform certain tasks.
products:
  - Manufacturing
release: "264"
---
# Experience Cloud Setup Checklist in Manufacturing Cloud

To successfully set up an Experience Cloud site for your manufacturing partners and customers, you must perform certain tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the high-level tasks involved in setting up an Experience Cloud site:

## Basic Configuration

- Review your assigned licenses on the Company Information page in Setup. Plan your implementation based on whether you have a Customer Community license or a Partner Community license. See [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US).
- Enable Digital Experiences and select a domain name. See [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US).
- Set up roles in your org so that you can share records with a group of users. Most Experience Cloud licenses require roles in your org. See [Create a User Role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&type=5&language=en_US).
- Review the capabilities of Partner Community and Customer Community Plus for Manufacturing. See [Partner and Customer Experience Cloud Licenses for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_licenses.htm&release=264.0.0&type=5 "Experience Cloud for Manufacturing is available with both Partner Community for Manufacturing and Customer Community Plus for Manufacturing licenses. Admins can build a partner portal or a customer portal based on the license they have.").
- Clone the Partner Community or Customer Community user profile. See [Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&type=5&language=en_US).
- Create a partner or customer user. See [Create a Partner User for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_partner_user.htm&release=264.0.0&type=5 "A manufacturer can create a partner portal by using Experience Cloud and collaborate with partners, distributors, and suppliers on sales agreements, forecasts, rebate programs, and so on. Partners can log in to the portal, track information about orders, work orders, and warranties. They can also get visibility into the activities related to their assets, leads, and opportunities.") or [Create a Customer User for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_customer_user.htm&release=264.0.0&type=5 "A manufacturer can create a customer portal by using Experience Cloud to help customers track the activities related to their assets, warranties, and so on. Create a user profile so that customers can log in to your portal and access information, resolve problems through self-service features, manage account and contact participants, and track the major milestones in the lifecycle of their assets.").
- Assign permission set licenses to the user.
- Provide the desired read, edit, create, and delete access on objects by editing the Standard Object Permissions section of the user profile. See [Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US).
- Provide the desired read and view access for each field on the objects by editing the Field-Level Security section of the user profile. See [Set Field Permissions in Permission Sets and Profiles](https://help.salesforce.com/s/articleView?id=users_profiles_fls.htm&language=en_US&type=5).
- Provide partner users permissions to manage, convert, and create leads via the General User Permissions section of the user profile. See [User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&type=5&language=en_US).
- Create a Digital Experience site by using the Manufacturing template. See [Create an Experience Cloud Site with the Manufacturing Template](https://help.salesforce.com/s/articleView?id=ind.sa_admin_mfgcomenable_task.htm&release=264.0.0&type=5 "Create an Experience Cloud site to connect with and collaborate with your partners and customers. To quickly build a site, use the predefined Manufacturing template that includes the Manufacturing objects and features. You can also create a site from scratch or by using another template and adding the Manufacturing objects to the site.").
- Add the user profile as a member of the site and activate the site. See [Create an Experience Cloud Site with the Manufacturing Template](https://help.salesforce.com/s/articleView?id=ind.sa_admin_mfgcomenable_task.htm&release=264.0.0&type=5 "Create an Experience Cloud site to connect with and collaborate with your partners and customers. To quickly build a site, use the predefined Manufacturing template that includes the Manufacturing objects and features. You can also create a site from scratch or by using another template and adding the Manufacturing objects to the site.").
- Customize the pages and components of the site by using Experience Builder. See [Recommended Customizations for Experience Cloud Sites for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_customize.htm&release=264.0.0&type=5 "Customize your Experience Cloud site for Manufacturing to collaborate with partner users on sales agreements, forecasts, assets, warranties, and so on. You can also customize the site to help customer users track the details on their fleets, cases, work orders, and so on.").
- Edit sharing settings and set up sharing rules to determine record access for users. See [Object and Record Sharing with External Users for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_sharing.htm&release=264.0.0&type=5 "Ensure that the external users who use the Experience Cloud site get the right access to the relevant records and that they can view only the information that you want to share with them. You can control sharing access at the level of objects, fields, and records.").

## Additional Configuration

- Enable Chatter feed for objects that are exposed to external users. See [Chatter in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.networks_chatter.htm&type=5&language=en_US).
- Enable Knowledge for Experience Cloud and help external users to create and manage topics. See [Enable Salesforce Knowledge in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_knowledge_access.htm&type=5&language=en_US).
- To completed additional configuration, review this Experience Cloud site setup checklist as well. See [Experience Cloud Site Setup Checklist](https://help.salesforce.com/s/articleView?id=experience.networks_napili_template_setup_checklist.htm&type=5&language=en_US).
- Share CRM Analytics dashboards with users. See [Enable Analytics in Your Experience Cloud Site.](https://help.salesforce.com/s/articleView?id=experience.networks_enable_wave.htm&type=5&language=en_US)
- Add reports and dashboards to the site. See [Experience Cloud Sites Report and Dashboard Considerations](https://help.salesforce.com/s/articleView?id=experience.networks_analytics_limitations.htm&type=5&language=en_US).