---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47fe548e9ce5660f2f22d4fadfe79e529747c8cd0d2b9268d74180a20a2cccd0
title: Update a Contact Activity in Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_contact_activity_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_contact_activity_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd07fe87e791f1fe90c939262715698bbb91068b9f8696803fce4562696f2fef
description: Modify a Sales and Service Cloud Contact activity in Journey Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Update a Contact Activity in Journey Builder

Modify a Sales and Service Cloud Contact activity in Journey Builder.

Make contact information available to Marketing Cloud Engagement or the current journey so you can update it. You can then use that information in the Account Activity to find the correct object and make updates to it.

1. Open the journey and select the contact.
2. Click **Find and Update**, or click **Simple Update** when journey data includes the object record to update.
    
    Find and Update requires that you have an Account ID in your journey or a Marketing Cloud Engagement attribute. You can also choose what happens when multiple matching records are found or when no records are found. You can use the Simple Update option when there’s already an Account object in the journey.
3. Map the object fields using a static value, Marketing Cloud Engagement attributes, or fields from other Sales and Service Cloud objects in the journey.
4. Optionally, enter a name, and then save.