---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a61081ec4a85457ff348a561831405bd8b8c36dac4933ed4253cdec7444ba17b
title: Import More Than Two Contacts to a Household at Once
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_import_more_than_two_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_import_more_than_two_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8f8308a17b86446a9c2953737acdd992335ad10d185da4e882bbba3723913f1
description: Here's how to import more than two contacts to the same household at once.
products:
  - Nonprofit
release: "264"
---
# Import More Than Two Contacts to a Household at Once

Here's how to import more than two contacts to the same household at once.

Salesforce automatically creates a Household Account for each Contact record you create. If you have more than two people in the same Household, use NPSP Data Import to import the records. Here's how to adjust your import template to accommodate this.

For each new Contact in the Household, add a new row containing Contact1 and include the new Contact in the Contact2 column. Salesforce will add that new Contact (in the Contact2 column) to Contact1's Household Account. You can repeat this process for any additional Contacts in the Household.

For example, let's say you want to import Jane Wilcox (Contact1), her husband, and her two kids. Add Jane Wilcox's Salesforce ID in the Contact1 Imported column for each Contact you want to import into her Household.

![Import spreadsheet with Jane Wilcox's Salesforce ID in each import row.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/import_template_match_id.png)