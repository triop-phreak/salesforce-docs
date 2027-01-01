---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 555f845067fd41754157c7ef8e7ba81dc7ba400332e8a0664af5209fb718a01d
title: Assign Object Permissions to the Connector User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_add_connector_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_add_connector_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2024617e2a3692363531e1cae0d29c47ce203ee37e9f0a9210b004780e599316
description: Because of Salesforce security restrictions, an admin must manually configure your connector user’s permissions for Salesforce standard objects. These objects aren’t covered by the Pardot Connector User permission set. This step applies only to Account Engagement business units with Salesforce connector v1, or business units using Marketing Data Sharing.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign Object Permissions to the Connector User

Because of Salesforce security restrictions, an admin must manually configure your connector user’s permissions for Salesforce standard objects. These objects aren’t covered by the Pardot Connector User permission set. This step applies only to Account Engagement business units with Salesforce connector v1, or business units using Marketing Data Sharing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

The Account Engagement connector user needs these permissions for these standard objects. How you apply these permissions is up to you. For more information about permissions, see the [User Permissions documentation](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&language=en_US).

  
| Object Name | Object Permissions | Field Permissions |
| --- | --- | --- |
| Accounts | View All Records | All standard and custom fields syncing with Account Engagement |
| Campaigns | Create/Edit/Read/View All Records | All standard and custom fields syncing with Account Engagement |
| CampaignMember | Create/Read/Edit | All standard and custom fields syncing with Account Engagement |
| Contacts | Create/Edit/Read/View All Records/Modify All Records | All standard and custom fields syncing with Account Engagement |
| Leads | Create/Edit/Read/View All Records/Modify All Records | All standard and custom fields syncing with Account Engagement |
| ObjectChangeLogs | View All Records/Modify All Records | All |
| Opportunity | View All Records | All standard and custom fields syncing with Account Engagement |
| Task | Edit Tasks | All standard and custom fields syncing with Account Engagement |
| Users | View All Users | All standard and custom fields syncing with Account Engagement |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note To streamline future troubleshooting assign the View Setup and Configuration to your connector user.