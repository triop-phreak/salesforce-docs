---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6fb9f19ac1871d38dec1b27442a648dd7c584c7ea820c3f6a55dc6873c47b34
title: Add Multiple Owners When You Create an Exploratory Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_exploratory_org_multiple_owners.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_exploratory_org_multiple_owners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: beb8d5a0426c53c0414ca5ccba1e2aab736d594b4bfb07aab0f965a2b4f086fc
description: Assign several analysts as owners at the moment you create an Exploratory Org, so your team can build and refine analytics assets together from the start. In the Create New Exploratory Org dialog, you search for and select additional owners, and every owner has the same access to all assets in the Exploratory Org.
products:
  - Cross Cloud
release: "264"
---
# Add Multiple Owners When You Create an Exploratory Org

Assign several analysts as owners at the moment you create an Exploratory Org, so your team can build and refine analytics assets together from the start. In the Create New Exploratory Org dialog, you search for and select additional owners, and every owner has the same access to all assets in the Exploratory Org.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**When:** This functionality is available in November 2026.

**Who:** To create an Exploratory Org, a user needs to be a Tableau Next Admin. To become an owner of an Exploratory Org, a user needs a Tableau Next Creator license and one of these roles: Tableau Next Self Service Analyst, Tableau Next Platform Analyst, or Tableau Next Admin.

**How:** To create an Exploratory Org with multiple owners, go to Administration, then Users, and open a user record. Create an Exploratory Org for that user. In the Create New Exploratory Org dialog, search for users in the Owner(s) field and select each additional owner. Enter a name and optional details, and click **Create Exploratory Org**.

Tableau Next admins automatically become owners of every Exploratory Org in your org, including existing ones, and you can’t remove them.

#### See Also

- [Create a Tableau Next Exploratory Org for One or More Analysts](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_create_personal_org.htm&language=en_US)
- [Delete Tableau Next Exploratory Org](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_delete_personal_org.htm&language=en_US)
- [Enable Tableau Next Exploratory Orgs](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_personal_org.htm&language=en_US)