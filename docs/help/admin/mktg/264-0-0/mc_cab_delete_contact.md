---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 125c9488f6d6a82eca201d8b06691ec6f968def4c535b80c266a71c2a51bb03d
title: Delete Contact Information from Your Account in Contact Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cab_delete_contact.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cab_delete_contact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f102b21b952fb2ffbbb5370e372b8a5fd896afdcbc585a55c4daead300db931
description: You can delete contact information from your account using Contact Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Delete Contact Information from Your Account in Contact Builder

You can delete contact information from your account using Contact Builder.

When deleting contact information, keep these considerations in mind:

- You can't restore deleted contacts. Before deleting any contacts, make sure to back up all necessary data.
- You can delete up to one million contacts per operation. To delete more contacts, perform more delete operations.
- When deleting contacts, the process scans all sendable data extensions in an account to remove the specified contact records. Having unnecessary sendable data extensions in your account can adversely affect performance. For more information about how to address account performance issues, see [Data Extension Limits and Guidelines](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_limits_data_extensions.htm&language=en_US).

1. Navigate to All Contacts in Contact Builder.
2. To delete a single contact, select the checkbox next to the contact. Click ![Contact Delete Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/mc_delete_contact_icon.png) and select **Delete selected contact**.
3. To delete multiple contacts on a single list view page, select the checkbox next to those contacts. Click ![Contact Delete Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/mc_delete_contact_icon.png) and select **Delete selected contact**. If you navigate away from the page before deleting, your selections are not saved.
4. To delete all contacts from a list or data extension, click ![Contact Delete Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/mc_delete_contact_icon.png) and select the source.
    1. Choose whether to delete from a list or data extension.
    2. Navigate to the correct list or data extension and select the appropriate checkbox.
    3. Choose whether you want to delete just the contacts from the list or data extension, or delete the entire list or data extension.
5. Click **Delete Contacts**.
6. Review the deletion information and click **Delete**.

To track deletion progress, click ![Contact Delete Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/mc_delete_contact_icon.png) and select **View Pending Deletions**.

To see the status of all deletions up to 30 days old, including deletions initiated through contact delete APIs, go to [Contact Analytics in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_contact_analytics.htm&release=264.0.0&type=5 "Contacts Analytics shows the status of your contact delete requests via either the Marketing Cloud Engagement Contact Builder app or your REST API calls. Use this dashboard to view four separate types of contact delete statistics. Use this dashboard in your top-level account.").