---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 101dcf02788894f9ff426b887bf0e1b7659704e9c72dd6be8d129cac02ac5134
title: License Updates and Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/overview_license_updates_user_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.overview_license_updates_user_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 090c99d1633893360a9df823ee4cd42dbb6e4102c59b3af1ad8b861bdaa1db46
description: When you purchase Salesforce, you receive licenses, permissions, and profiles that shape your org and what users can do in it. You can also create permission sets to help with permission management. Understand the impact of license updates on permissions in your profiles and permission sets.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# License Updates and Your Org

When you purchase Salesforce, you receive licenses, permissions, and profiles that shape your org and what users can do in it. You can also create permission sets to help with permission management. Understand the impact of license updates on permissions in your profiles and permission sets.

Changes to your org impact its functionality and your users. For instance, what happens if you upgrade your Salesforce edition? Or maybe you decide to purchase an add-on license. Let’s say that your org:

- Upgraded from Professional Edition to Enterprise Edition
- Uses Service Cloud, and you purchased the additional functionality that the SOS add-on offers

After you upgrade:

- You want to use approval processes. Review the relevant user and object-level permissions for users who are approval admins.
- Ensure that you enable related features for the SOS add-on. Give users who need the add-on the correct permissions. For best results, use Salesforce Help to set up your add-on. For example, you must enable Omni-Channel in your org before you set up SOS.

Each org is different, and each user has different requirements. When you purchase an upgrade or add-on, we suggest reviewing help topics and videos in Salesforce Help and checking user permissions.

To see which profile and permission sets that a user is assigned, from Setup, in the Quick Find box, enter Users. Click the name of the user whose information you want to view. To check the assigned profile, look for Profile. For permission set information, click **Permission Set License Assignments** or **Permission Set Assignments: Activation Required**.

#### See Also

- [Salesforce Editions](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition.htm&release=264.0.0&type=5 "We offer bundles of features and services, each geared toward specific business needs.")
- [What Happens When You Purchase Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&release=264.0.0&type=5 "New to Salesforce, or maybe you’re not so new? In either case, to get the most out of Salesforce, it helps to know how your org is created and the types of licenses, permissions, and profiles that you receive. Understanding how these elements interact and impact what users can do saves you time.")
- [Licenses Overview](https://help.salesforce.com/s/articleView?id=users_licenses_overview.htm&language=en_US)