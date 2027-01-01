---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 012f42bc195ad0802118236bdf76fbc090db2255e978c2d6b12a1a6374e8d31c
title: Add Custom Fields to the Recurring Donation Entry Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_add_custom_fields_to_rd_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_custom_fields_to_rd_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a331d280a346259c8a465efea40f0a676f4589599859b5a69c5d38350cc37c7b
description: NPSP provides an entry form for Recurring Donations. Add your custom Recurring Donation fields to the entry form.
products:
  - Nonprofit
release: "264"
---
# Add Custom Fields to the Recurring Donation Entry Form

NPSP provides an entry form for Recurring Donations. Add your custom Recurring Donation fields to the entry form.

NPSP overrides the standard New and Edit buttons for Recurring Donations with a custom entry form. The custom entry form helps users enter Recurring Donations correctly. For example, the available fields on the entry form change based on whether the Recurring Type is Open or Fixed.

When you add custom fields to the Recurring Donations page layout, they're visible on record detail pages but not editable in the entry form. If you want users to edit your custom fields, you must add them to the entry form.

Let's say that your fundraising team wants to record notes about Recurring Donations as they enter or edit them. To fulfill the request, you create a text field entitled Stewardship Notes and add it to the entry form.

To add a custom field to the Recurring Donation entry form:

1. In **Setup**, go to **Object Manager** | **Recurring Donation**.
2. Click **Field Sets**.
3. Click **Recurring Donations Entry Form Custom Fields**.
4. Click and drag a custom field from the list of available fields to the section labeled **In The Field Set**. In our example, we place **Stewardship Notes** in the field set.
5. Click **Save**.

Your custom field appears in the **Custom Fields** section of the Recurring Donations entry form.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note You can only add your own custom fields to the entry form, not fields included in NPSP.