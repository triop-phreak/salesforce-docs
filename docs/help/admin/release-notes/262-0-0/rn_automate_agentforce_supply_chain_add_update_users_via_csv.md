---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4550814968f2e3b37269d982156e51404a8aea69f9b2bb94459de95aee350e5d
title: Add or Update Users in Bulk with a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_agentforce_supply_chain_add_update_users_via_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_agentforce_supply_chain_add_update_users_via_csv.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7090ef0525bae79f9584ff0553cade031267c3e8ece08ed4be91f3abce8c50bb
description: Invite new users and update roles for existing users in a single CSV upload, instead of updating roles one at a time. Now, you can also upload up to 10,000 rows per upload.
products:
  - Cross Cloud
release: "262"
---
# Add or Update Users in Bulk with a CSV File

Invite new users and update roles for existing users in a single CSV upload, instead of updating roles one at a time. Now, you can also upload up to 10,000 rows per upload.

**Where:** This feature applies to an Agentforce Operations workspace that's external to Salesforce for an additional cost. To purchase an Agentforce Operations license, contact your Salesforce account executive.

**How:** While bulk adding and updating users by using a CSV file, Agentforce Operations distinguishes between new and existing users in the **Review** step. The table shows an **Update** action for existing users and a **Create** action for new users. An upload adds new roles specified in the CSV for users with updates without removing any of a user's existing roles.

#### See Also

- [_Salesforce Help_: Add and Update Multiple Users in Bulk in Agentforce Operations](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_create_update_multiple_users.htm&type=5&language=en_US)